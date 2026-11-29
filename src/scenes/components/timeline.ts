/**
 * Components and the registry — the timeline. Single source of truth for picture AND sound.
 * PURE ESP-IDF: app_main, driver/gpio.h, ESP_LOGI, idf_component_register, the IDF Component
 * Manager and espressif/button 4.2.3. No Arduino.
 *
 *   problem → answer (components) → own (button_helper) → register (idf_component_register)
 *     → requires (REQUIRES / PRIV_REQUIRES, two build errors) → registry (add-dependency)
 *     → download (managed_components, dependencies.lock) → usecode → device
 *     (iot_button_new_gpio_device) → callbacks (iot_button_register_cb) → run → payoff
 *
 * Every time below is SCENE-RELATIVE. Every cue is `w(line, word)` from the generated block
 * (`node scripts/vo-plan.ts components`). Every build error, command output and log line is from
 * a real run of ./lab (FACTS.md "Lab"); the presses are simulated in QEMU.
 *
 * Import-free on purpose (type-only imports are erased): Node runs it as-is.
 * Every claim on screen or in the VO is sourced in ./FACTS.md.
 */
import type { Caption } from '../../components/pwm';

export type SceneId =
  | 'problem'
  | 'answer'
  | 'own'
  | 'register'
  | 'requires'
  | 'registry'
  | 'download'
  | 'usecode'
  | 'device'
  | 'callbacks'
  | 'run'
  | 'payoff';

export const FPS = 30;
export const SECTION = '2-core-skills';
/** Position in its module (intro = 0); prefixes the files in out/<section>/. */
export const NUMBER = 4;

// ── generated: VO plan (node scripts/vo-plan.ts components) — do not edit by hand ──
export const VO_AT: Record<string, number> = {"p1":0.8,"p2":9.36,"p3":16.04,"p4":24.72,"p5":29.24,"p6":38.44,"p7":51.6,"a1":0.6,"a2":11.14,"a3":21.54,"a4":36.32,"a5":43.42,"a6":55.08,"o1":0.6,"o2":7.56,"o3":13.74,"o4":26.54,"o5":32.88,"o6":44.68,"o7":56.42,"o8":63.94,"o9":70.84,"c1":0.6,"c2":8.88,"c3":16.9,"c4":25.08,"c5":38.68,"c6":44.92,"c7":53.44,"r1":0.6,"r2":9.02,"r3":17.76,"r4":25.1,"r5":39.72,"g1":1,"g2":8.26,"g3":16.04,"g4":24.46,"g5":32.8,"g6":42.7,"g7":56.9,"d1":0.8,"d2":8.7,"d3":18.64,"d4":27,"d5":40.3,"d6":49.88,"d7":61.2,"u1":0.8,"u2":11,"u3":17.56,"u4":29.2,"v1":0.6,"v2":6.68,"v3":14.86,"k1":0.6,"k2":11.28,"k3":18.66,"k4":29.74,"n1":0.8,"n2":8.86,"n3":17.3,"n4":23.4,"n5":31.34,"x1":0.8,"x1b":8.72,"x1c":14.38,"x2":17.86};
export const SCENE_DUR: Record<string, number> = {"problem":56.5,"answer":64.68,"own":81.68,"register":60.94,"requires":51.56,"registry":68.98,"download":80.42,"usecode":37.26,"device":25.44,"callbacks":38.04,"run":40.8,"payoff":24.74};
export const VO_WORDS: Record<string, [string, number][]> = {
  p1: [["Let's",0],["say",0.34],["you",0.44],["want",0.56],["the",0.72],["button",0.88],["code",1.1],["from",1.44],["the",1.92],["callbacks",2.08],["video",2.5],["in",2.86],["a",3.3],["place",3.4],["of",3.68],["its",3.82],["own",3.94],["so",4.3],["that",4.8],["main",4.98],[".c",5.38],["only",6.12],["holds",6.58],["your",7],["own",7.3],["code.",7.54]],
  p2: [["And",0],["you",0.2],["want",0.34],["that",0.54],["button",0.72],["code",1.02],["in",1.4],["one",1.68],["piece",1.9],["so",2.26],["you",2.68],["can",2.78],["take",2.96],["it",3.16],["to",3.28],["your",3.4],["next",3.5],["project",3.68],["and",4.08],["use",4.56],["it",4.74],["there",4.92],["as",5.16],["it",5.4],["is.",5.54]],
  p3: [["The",0],["obvious",0.18],["first",0.44],["try",0.78],["is",1.08],["to",1.28],["cut",1.44],["the",1.62],["button",1.76],["code",1.96],["out",2.26],["of",2.5],["main",2.66],[".c",2.8],["and",3.32],["paste",3.76],["it",4.1],["into",4.3],["a",4.48],["new",4.64],["file",4.82],["beside",5.12],["it",5.52],["called",5.88],["ButtonHelper",6.46],[".c",7.26]],
  p4: [["main",0],[".c",0.26],["is",0.64],["24",0.84],["lines",1.22],["shorter",1.54],["now.",1.9],["Let's",2.96],["build",3.18],["it!",3.32]],
  p5: [["The",0],["build",0.18],["stops",0.38],["with",0.74],["an",0.94],["error.",1.14],["Implicit",1.96],["declaration",2.26],["of",2.7],["function",3.06],["watch",3.48],["button.",3.98],["main",5.84],[".c",6],["doesn't",6.5],["know",6.82],["what",7],["watch",7.18],["button",7.42],["is",7.66],["anymore.",8]],
  p6: [["And",0],["even",0.2],["if",0.4],["main",0.66],[".c",0.82],["knew",1.32],["it,",1.56],["the",2.36],["last",2.5],["step",2.78],["of",3.2],["the",3.38],["build,",3.56],["which",4.06],["joins",4.26],["all",4.62],["the",5],["compiled",5.2],["pieces",5.62],["into",5.98],["one",6.24],["program,",6.48],["would",7.42],["say",7.58],["undefined",7.88],["reference",8.6],["to",9.18],["watch",9.5],["button.",9.78],["Nothing",11],["compiled",11.3],["the",11.76],["new",11.92],["file.",12.08]],
  p7: [["So",0],["how",0.18],["do",0.34],["you",0.44],["tell",0.52],["the",0.76],["build",0.92],["about",1.26],["a",1.8],["new",1.96],["piece",2.2],["of",2.44],["code?",2.66]],
  a1: [["Think",0],["of",0.24],["a",0.4],["gadget",0.5],["that",0.86],["comes",1.1],["in",1.38],["a",1.54],["box.",1.7],["The",2.52],["label",2.62],["says",2.86],["what's",3.22],["inside,",3.8],["the",4.76],["leaflet",4.92],["shows",5.32],["you",5.62],["how",5.8],["to",5.94],["use",6.12],["it,",6.34],["and",6.76],["the",6.92],["side",7.04],["says",7.4],["what",7.76],["else",8.14],["you",8.3],["need,",8.48],["like",9.04],["batteries.",9.2]],
  a2: [["ESP",0],["-IDF",0.46],["builds",0.98],["your",1.24],["program",1.4],["from",1.8],["boxes",2.02],["like",2.38],["that,",2.64],["called",3.3],["components.",3.6],["A",4.74],["component",4.86],["is",5.26],["a",5.48],["folder",5.66],["of",5.9],["code",6.12],["with",6.3],["a",6.46],["file",6.64],["called",6.86],["CMakeLists,",7.2],["which",8.74],["is",8.94],["its",9.1],["label.",9.26]],
  a3: [["The",0],["main",0.2],["folder",0.38],["of",0.74],["your",0.9],["project",1],["is",1.32],["already",1.58],["a",1.9],["component.",2.08],["Its",3.18],["CMakeLists",3.32],["file",4.38],["registers",4.8],["it",5.26],["with",5.44],["one",5.62],["call,",5.84],["IDFComponentRegister,",6.66],["and",8.9],["its",9.12],["list",9.3],["of",9.54],["files",9.7],["to",10.04],["compile,",10.22],["called",10.98],["SRCS,",11.14],["holds",12.7],["only",12.92],["main",13.32],[".c.",13.62]],
  a4: [["That's",0],["why",0.38],["the",0.5],["new",0.68],["file",0.84],["was",1.3],["never",1.78],["compiled.",2.06],["It",3.22],["sat",3.28],["in",3.56],["mains",3.88],["folder,",4.1],["but",4.56],["it",4.92],["wasn't",5.06],["on",5.36],["mains",5.5],["list.",5.86]],
  a5: [["ESP",0],["-IDF",0.44],["itself",0.94],["is",1.24],["built",1.48],["the",1.68],["same",1.86],["way.",2.04],["The",2.76],["GPIO",2.86],["driver,",3.26],["logging",4.28],["and",4.54],["free",4.94],["RTOS",5.24],["are",6.06],["each",6.58],["a",6.78],["component",6.98],["and",7.36],["this",8.1],["projects",8.26],["build",8.66],["uses",8.92],["over",9.24],["a",9.6],["hundred",9.76],["and",9.98],["forty",10.2],["of",10.42],["them.",10.6]],
  a6: [["So",0],["the",0.2],["answer",0.38],["is",0.72],["a",1],["component",1.16],["of",1.54],["its",1.72],["own",1.86],["for",2.18],["the",2.46],["button",2.62],["code.",2.86],["A",3.8],["component",3.92],["is",4.36],["a",4.86],["package",5.02],["of",5.24],["code",5.42],["that",5.78],["you",6.16],["add",6.32],["to",6.6],["your",6.92],["project.",7.04]],
  o1: [["In",0],["your",0.16],["project",0.28],["folder,",0.64],["make",1.14],["a",1.3],["folder",1.44],["called",1.74],["Components.",2.04],["Inside",3.18],["it,",3.44],["make",3.76],["one",3.92],["named",4.2],["after",4.66],["your",4.96],["component,",5.12],["ButtonHelper.",6.06]],
  o2: [["It",0],["holds",0.18],["three",0.42],["files,",0.7],["a",1.54],["file",1.64],["of",1.86],["code,",2],["a",2.84],["header",2.96],["and",3.26],["its",3.72],["own",3.9],["CMakeLists",4.06],["file.",4.98]],
  o3: [["ButtonHelper",0.68],[".c",1.24],["is",1.8],["the",2.26],["button",2.44],["code",2.68],["you",2.9],["cut",3.04],["out",3.26],["of",3.42],["main",3.58],[".c,",3.7],["unchanged.",4.46],["At",5.72],["the",5.88],["top,",6.02],["it",6.6],["includes",6.66],["its",7.16],["own",7.42],["header",7.64],["and",7.94],["the",8.42],["two",8.56],["free",8.86],["RTOS",9.36],["headers",9.92],["that",10.38],["vTaskDelay",10.86],["needs.",11.6]],
  o4: [["The",0],["header",0.22],["is",0.4],["the",0.72],["leaflet.",0.86],["As",1.82],["in",1.98],["the",2.12],["pointers",2.32],["video,",2.54],["a",3.26],["header",3.36],["is",3.54],["the",3.72],["file",3.86],["you",4.14],["include",4.28],["to",4.74],["use",5.04],["something.",5.4]],
  o5: [["This",0],["one",0.28],["holds",0.5],["the",0.9],["declaration",1.16],["of",1.74],["WatchButton,",2.08],["its",3.06],["first",3.24],["line",3.56],["with",3.92],["a",4.36],["semicolon",4.54],["instead",5.24],["of",5.56],["the",5.76],["body.",5.9],["It",6.56],["tells",6.82],["OtherCode",7.08],["the",7.66],["function's",8.1],["name,",8.7],["what",9.32],["it",9.42],["takes,",9.58],["and",10.28],["what",10.42],["it",10.56],["gives",10.7],["back.",10.88]],
  o6: [["Above",0],["it",0.26],["is",0.44],["the",0.58],["typedif",0.76],["for",1.24],["press",1.56],["CBT",2.02],["from",3.16],["the",3.64],["callbacks",3.84],["video",4.22],["and",4.6],["an",5.02],["include",5.16],["for",5.46],["driver",5.7],["slash",6.08],["GPIO",6.42],["dot",7.2],["H",7.64],["because",7.96],["the",8.6],["declaration",8.82],["uses",9.34],["GPIO",9.74],["numT",10.58]],
  o7: [["At",0],["the",0.2],["very",0.38],["top,",0.56],["the",1.24],["line",1.36],["pragma",1.72],["once",2.36],["means",2.66],["that",3.38],["the",3.62],["header",3.74],["is",3.9],["only",4.12],["read",4.36],["once,",4.58],["even",5.26],["if",5.56],["it's",5.7],["included",5.92],["twice.",6.24]],
  o8: [["Back",0],["in",0.2],["main",0.38],[".c,",0.54],["the",1.56],["24",1.66],["lines",2.08],["you",2.44],["cut",2.58],["are",2.9],["now",3.22],["one",3.4],["line,",3.68],["include",4.32],["buttonhelper",4.68],[".h.",5.44]],
  o9: [["In",0],["VS",0.24],["Code,",0.5],["the",1.38],["command",1.44],["ESP",1.86],["-IDF,",2.56],["create",3.52],["new",3.92],["ESP",4.24],["-IDF",4.74],["component,",5.26],["makes",6.08],["a",6.38],["folder",6.52],["like",6.78],["this",7],["for",7.22],["you,",7.5],["ready",8.08],["to",8.26],["fill",8.48],["in.",8.66]],
  c1: [["The",0],["label",0.2],["is",0.48],["ButtonHelper's",0.72],["own",1.64],["CMakeLists",1.8],["file.",2.62],["It's",3.44],["one",3.66],["call",3.94],["to",4.42],["IDF",4.86],["component",5.36],["register",5.78],["with",6.32],["three",6.74],["parts.",7]],
  c2: [["SRCS",0.5],["lists",0.98],["the",1.24],["files",1.46],["to",1.72],["compile.",1.9],["Here",3.06],["it's",3.24],["button",3.66],["-helper",3.9],[".c,",4.36],["which",5.12],["is",5.36],["the",5.5],["step",5.66],["the",5.94],["first",6.14],["try",6.36],["was",6.66],["missing.",6.84]],
  c3: [["Include",0.3],["dia's",0.8],["names,",1.3],["the",1.76],["folder",1.88],["that",2.14],["holds",2.32],["the",2.6],["header,",2.8],["so",3.34],["that",3.56],["other",3.72],["components",3.96],["can",4.44],["include",4.68],["it.",4.96],["Here,",5.6],["that's",6.14],["the",6.4],["include",6.56],["folder.",6.86]],
  c4: [["requires",0],["lists",0.58],["the",1.04],["other",1.34],["components",1.52],["this",2],["one",2.2],["needs,",2.34],["like",2.74],["the",3.18],["batteries",3.34],["on",3.66],["the",3.86],["box.",3.98],["The",5.4],["header",5.52],["includes",5.72],["driver",6.18],["slash",6.62],["GPIO",7],["dot",7.82],["H",8.18],["so",8.5],["it",8.92],["needs",9.04],["ESP",9.26],["driver",9.8],["GPIO",10.28],["the",10.92],["GPIO",11.62],["driver",12.16]],
  c5: [["Main",0],["doesn't",0.24],["have",0.56],["to",0.66],["list",0.86],["ButtonHelper.",1.06],["The",2.08],["main",2.22],["component",2.4],["can",2.8],["use",3.12],["every",3.34],["component",3.6],["in",4.1],["the",4.34],["build",4.46],["without",4.72],["asking.",5.02]],
  c6: [["Let's",0],["build",0.36],["it",0.5],["and",0.74],["run",1],["it",1.2],["with",1.54],["the",1.72],["same",1.88],["button",2.08],["presses",2.38],["as",2.72],["in",3.2],["the",3.34],["callbacks",3.46],["video.",3.82]],
  c7: [["The",0],["log",0.22],["is",0.38],["the",0.54],["same",0.66],["as",0.88],["before,",1.04],["line",1.82],["for",1.94],["line.",2.12],["Only",2.9],["the",3.1],["button",3.34],["code's",3.6],["home",4.12],["has",4.32],["changed.",4.56]],
  r1: [["There",0],["are",0.18],["two",0.3],["ways",0.44],["to",0.72],["say",0.92],["what",1.18],["a",1.38],["component",1.5],["needs.",1.84],["Requires",2.98],["is",3.34],["for",3.64],["what",3.82],["your",3.98],["header",4.14],["includes,",4.38],["so",5.46],["anyone",5.64],["who",5.96],["includes",6.12],["your",6.44],["header",6.64],["gets",6.9],["it",7.26],["too.",7.48]],
  r2: [["PRIV",0],["requires,",0.72],["short",1.72],["for",1.82],["private",2.06],["requires,",2.32],["is",3.2],["for",3.44],["what",3.64],["only",3.78],["your",4.04],[".c",4.38],["files",4.88],["use.",5.24],["It",6.1],["stays",6.34],["inside",6.74],["your",7.3],["component.",7.52]],
  r3: [["Button",0],["helper's",0.32],["header",0.78],["includes",0.96],["driver",1.46],["slash",1.9],["GPIO",2.24],["dot",3.02],["H",3.36],["so",3.66],["the",4.2],["GPIO",4.34],["driver",4.88],["goes",5.38],["under",5.64],["requires.",5.92]],
  r4: [["leave",0],["the",0.32],["requires",0.52],["line",0.88],["out",1.18],["and",1.52],["the",2.08],["build",2.2],["stops",2.4],["driver",2.92],["slash",3.62],["GPIO",4.08],["dot",4.98],["H",5.62],["no",6],["such",6.66],["file",6.96],["or",7.34],["directory",7.5],["a",7.96],["component",9.44],["only",9.82],["sees",10.22],["another",10.6],["components",11.02],["headers",11.56],["once",11.96],["it",12.5],["says",12.68],["it",12.9],["needs",13.18],["it",13.46]],
  r5: [["Leave",0],["out",0.26],["include",0.52],["-dirs",1.02],["instead",1.46],["and",1.94],["nobody",2.32],["can",2.64],["find",2.94],["your",3.2],["header,",3.4],["not",4.04],["even",4.28],["button",4.52],["-helper",4.98],[".c,",5.44],["button",6.38],["-helper",6.58],[".h,",6.94],["no",7.92],["such",8.1],["file",8.44],["or",8.9],["directory.",9.24]],
  g1: [["Your",0],["helper",0.18],["works,",0.44],["but",1.06],["it's",1.12],["simple.",1.36],["It",1.9],["can't",2.02],["spot",2.34],["a",2.56],["double",2.72],["click",2.9],["and",3.14],["it",3.6],["never",3.76],["returns,",3.96],["so",5.02],["AppMain",5.12],["is",5.54],["stuck",5.8],["inside",6.04],["it.",6.38]],
  g2: [["Telling",0],["presses",0.42],["apart",0.92],["well",1.28],["is",1.6],["harder",1.86],["than",2.2],["it",2.42],["looks,",2.56],["and",3.26],["someone",3.3],["has",3.56],["already",3.72],["written",4.06],["that",4.42],["code",4.68],["as",5.1],["a",5.54],["component",5.7],["you",6.1],["can",6.34],["download.",6.54]],
  g3: [["Espressif",0],["keeps",0.68],["an",1.04],["online",1.22],["catalog",1.62],["of",1.98],["components",2.28],["called",2.8],["the",3.36],["ESP",3.58],["component",4.1],["registry",4.58],["at",5.16],["components",5.66],[".espressif",6.14],[".com",7.14]],
  g4: [["Its",0],["page",0.22],["for",0.5],["expressive",0.72],["slash",1.16],["button",1.52],["shows",1.92],["the",2.48],["latest",2.74],["version",3.02],["4",3.52],[".2",4.02],[".3",4.52],["and",5.1],["the",5.68],["command",5.82],["that",6.16],["adds",6.36],["it",6.66],["to",6.82],["your",6.94],["project.",7.1]],
  g5: [["So,",0],["in",0.74],["your",0.8],["project",0.96],["folder,",1.26],["you",2.02],["run",2.1],["idf",2.32],[".py",3.16],["add",3.84],["-dependency",4.54],["with",5.22],["expressive",5.58],["-slash",6.14],["-button",6.6],["caret",6.96],["4",7.8],[".2",8.12],[".3",8.58]],
  g6: [["Espressif",0],["is",0.7],["who",0.94],["publishes",1.1],["it,",1.56],["and",2.34],["button",2.42],["is",2.72],["its",3.28],["name.",3.48],["caret4",4.38],[".2",4.78],[".3",5.42],["means",6.12],["this",6.56],["version,",6.82],["or",7.46],["any",7.66],["newer",7.86],["version",8.16],["4,",8.54],["but",9.1],["never",9.32],["5,",9.52],["because",10.42],["a",10.72],["new",10.9],["first",11.08],["number",11.36],["can",11.7],["change",12],["how",12.36],["you",12.8],["call",12.98],["it.",13.2]],
  g7: [["The",0],["command",0.14],["writes",0.44],["one",0.78],["file",1.04],["into",1.44],["the",1.7],["main",1.9],["folder",2.1],["called",2.54],["idfcomponent",3.08],[".yaml.",4.04],["It's",5.16],["the",5.44],["list",5.54],["of",5.72],["components",5.88],["main",6.36],["needs",6.76],["and",7.24],["its",7.72],["last",7.86],["line",8.14],["is",8.42],["expressive",8.64],["slash",9.24],["button.",9.72]],
  d1: [["Nothing",0],["is",0.3],["downloaded",0.52],["yet.",0.94],["On",1.88],["the",1.94],["next",2.04],["build,",2.22],["ESP",3.06],["-IDF",3.62],["reads",4.5],["that",4.84],["list",5.1],["and",5.4],["fetches",5.72],["what's",6.1],["on",6.36],["it",6.5],["from",6.62],["the",6.8],["registry.",6.94]],
  d2: [["It",0],["processes",0.18],["three",0.6],["the",1.06],["button",1.78],["component",1.98],["a",2.42],["small",2.68],["component",3],["that",3.38],["the",3.56],["button",3.7],["component",3.9],["needs",4.3],["itself",4.56],["and",5.12],["IDF",5.74],["which",6.46],["is",7.22],["ESP",7.42],["-IDF.",8.02]],
  d3: [["The",0],["downloads",0.2],["land",0.46],["in",0.8],["a",0.96],["new",1.04],["folder,",1.18],["called",1.88],["Managed",2.36],["Components,",2.96],["and",3.94],["the",4.12],["exact",4.26],["versions",4.58],["go",5],["into",5.28],["a",5.48],["new",5.58],["file,",5.74],["dependencies",6.48],[".loc.",6.88]],
  d4: [["Think",0],["of",0.2],["a",0.32],["shopping",0.46],["list",0.68],["and",1],["a",1.32],["receipt.",1.42],["ID",2.48],["if",2.84],["component",3.26],[".yaml",3.78],["is",4.4],["the",4.62],["list,",4.78],["button",5.46],["4",5.7],[".2",6.26],[".3",6.7],["or",7.28],["newer.",7.66],["Dependencies",8.54],[".lock",9.04],["is",9.6],["the",9.92],["receipt.",10.1],["Exactly",10.96],["4",11.42],[".2",11.7],[".3.",12.16]],
  d5: [["If",0],["you",0.22],["keep",0.32],["your",0.52],["project",0.7],["in",1.06],["Get,",1.32],["a",1.98],["tool",2.14],["that",2.42],["saves",2.62],["every",3.04],["version",3.48],["of",3.86],["your",4.06],["code,",4.22],["put",4.96],["the",5.12],["list",5.3],["and",5.48],["the",5.78],["receipt",5.9],["in",6.16],["it,",6.36],["so",6.62],["that",6.9],["every",7.06],["build",7.28],["gets",7.5],["the",7.78],["same",7.98],["versions.",8.24]],
  d6: [["But",0],["leave",0.2],["managed",0.44],["components",0.98],["out.",1.5],["The",2.24],["build",2.46],["downloads",2.64],["it",3.08],["again",3.2],["whenever",3.46],["it's",3.74],["missing,",4],["so",4.58],["a",4.78],["change",4.96],["you",5.14],["make",5.3],["in",5.44],["there",5.56],["gets",5.72],["lost.",5.94],["To",6.82],["change",6.94],["a",7.28],["downloaded",7.46],["component,",7.78],["copy",8.74],["it",8.94],["into",9.12],["your",9.38],["components",9.58],["folder.",10.04]],
  d7: [["Open",0],["the",0.3],["button",0.46],["components",0.66],["folder",1.14],["and",1.54],["you'll",2.08],["find",2.24],["a",2.4],["CMakeLists",2.58],["file",3.46],["just",3.84],["like",4.28],["yours.",4.5],["Its",5.44],["header",5.58],["includes",5.76],["driver",6.24],["slash",6.88],["GPIO",7.22],["dot",7.88],["H",8.42],["so",8.78],["requires",9.3],["has",9.76],["the",10.18],["GPIO",10.34],["driver.",10.9],["Only",12.18],["its",12.6],["code",12.96],["uses",13.36],["a",13.7],["timer",13.98],["so",14.24],["private",14.7],["requires",15.04],["has",15.64],["ESP",16.1],["timer.",16.64]],
  u1: [["Now,",0],["main",0.66],[".c.",0.84],["Instead",1.66],["of",1.96],["your",2.16],["header,",2.28],["it",2.72],["includes",2.8],["two",3.14],["of",3.5],["the",3.72],["button",3.96],["components",4.3],["IOT",4.94],["button",5.9],[".h",6.5],["and",7.08],["button",7.64],["GPIO",7.94],[".h.",8.66]],
  u2: [["The",0],["button",0.2],["settings",0.4],["come",0.76],["in",1.04],["two",1.16],["structs",1.34],["that",1.8],["you",1.88],["fill",2],["in",2.2],["by",2.34],["name,",2.46],["like",3.2],["GPIO",3.32],["config",4.14],["T",4.66],["in",5.04],["the",5.24],["pointers",5.38],["video.",5.62]],
  u3: [["Button",0],["configT",0.36],["gets",1.22],["a",1.78],["long",2.02],["press",2.26],["time",2.5],["of",2.86],["a",3.02],["thousand",3.26],["milliseconds.",3.58],["One",4.78],["second,",4.96],["the",5.78],["same",5.86],["as",6.16],["your",6.38],["helper.",6.52],["The",7.44],["short",7.58],["press",7.78],["time",8.02],["is",8.28],["left",8.42],["out,",8.66],["so",9.14],["it's",9.22],["zero,",9.44],["which",10.06],["means",10.2],["the",10.48],["default.",10.7]],
  u4: [["Button",0],["GPIO",0.32],["config",0.96],["T",1.56],["gets",1.9],["the",2.14],["pin",2.3],["and",2.56],["an",3.06],["active",3.18],["level",3.42],["of",3.66],["zero",3.84],["because",4.22],["pressed",4.94],["reads",5.42],["zero.",5.8]],
  v1: [["IoT",0],["button,",0.54],["new",1.54],["GPIO",1.64],["device,",2.22],["takes",3.32],["both",3.62],["structs",3.96],["by",4.7],["their",4.96],["address.",5.14]],
  v2: [["The",0],["third",0.22],["argument",0.46],["is",0.94],["the",1.12],["address",1.26],["of",1.62],["BTN,",2],["where",3.14],["the",3.5],["call",3.64],["writes",3.84],["a",4.14],["handle,",4.36],["a",5.02],["name",5.14],["for",5.28],["your",5.48],["button",5.64],["which",5.88],["the",6.14],["other",6.36],["button",6.54],["calls",6.82],["TAKE.",7.18]],
  v3: [["It",0],["sets",0.18],["up",0.4],["the",0.6],["pin",0.74],["for",0.94],["you",1.18],["as",1.4],["an",1.84],["input",1.98],["with",2.24],["the",2.46],["pull",2.62],["-up",2.78],["on,",2.92],["and",3.74],["it",3.98],["returns",4.12],["an",4.48],["ESP",4.72],["error",5.16],["T,",5.54],["so",6.24],["it",6.46],["goes",6.6],["inside",6.82],["ESP",7.34],["error",8.14],["check.",8.46]],
  k1: [["Then",0],["IoT.",0.3],["Button",1.42],["register",1.58],["C,",1.92],["B,",2.62],["hands",3.04],["over",3.22],["one",3.48],["callback.",3.72],["It",4.58],["takes",4.74],["the",4.96],["button,",5.16],["the",5.76],["event,",5.9],["extra",6.36],["settings",6.6],["which",6.96],["null",7.26],["leaves",7.54],["out,",7.78],["your",8.44],["function",8.6],["and",8.96],["your",9.4],["ARG.",9.62]],
  k2: [["You",0],["call",0.16],["it",0.38],["twice.",0.5],["Toggle",1.28],["for",1.48],["a",1.72],["single",1.9],["click,",2.08],["and",2.64],["blink",2.88],["for",3.14],["the",3.32],["start",3.44],["of",3.7],["a",3.8],["long",3.92],["press,",4.12],["both",4.9],["with",5.26],["the",5.52],["address",5.66],["of",5.98],["LED.",6.22]],
  k3: [["Its",0],["callbacks",0.22],["take",0.72],["two",1],["arguments,",1.32],["first",2.12],["which",2.48],["button,",2.72],["then",3.42],["your",3.74],["arg,",3.96],["so",4.88],["toggle",5.08],["and",5.36],["blink",5.58],["both",5.78],["get",6.08],["a",6.34],["new",6.5],["first",6.7],["parameter,",7.1],["called",8.12],["button,",8.52],["which",9.4],["they",9.6],["don't",9.78],["use.",10]],
  k4: [["Leave",0],["them",0.24],["with",0.4],["one",0.56],["argument",0.78],["and",1.26],["the",1.76],["build",1.92],["stops.",2.24],["Incompatible",3.18],["pointer",3.82],["type.",4.24],["The",4.78],["mistake",4.84],["from",5.14],["the",5.4],["callbacks",5.58],["video.",5.96]],
  n1: [["One",0],["more",0.22],["change,",0.42],["now",1.5],["AppMain",1.62],["returns",2.4],["because",2.94],["the",3.6],["component",3.84],["checks",4.22],["the",4.56],["button",4.76],["every",5.04],["five",5.48],["milliseconds",5.86],["in",6.36],["the",6.96],["background.",7.1]],
  n2: [["But",0],["the",0.2],["callbacks",0.44],["still",0.82],["use",1.06],["LED",1.34],["after",1.76],["that,",2.12],["so",2.88],["LED",2.94],["gets",3.34],["the",3.64],["word",3.82],["static,",3.96],["which",4.7],["keeps",4.88],["it",5.18],["alive,",5.32],["after",6.1],["AppMain",6.42],["has",6.92],["returned.",7.18]],
  n3: [["Let's",0],["run",0.4],["it",0.52],["with",0.76],["the",1.28],["same",1.42],["presses.",1.68]],
  n4: [["App",0],["main",0.24],["returns",0.4],["straight",0.78],["away",1.12],["and",1.42],["the",1.92],["presses",2.08],["arrive",2.32],["as",2.7],["before.",2.96],["The",4.3],["long",4.48],["press",4.66],["lands",4.9],["as",5.2],["soon",5.44],["as",5.56],["you've",5.72],["held",5.98],["the",6.08],["button",6.24],["for",6.42],["one",6.62],["second.",6.78]],
  n5: [["The",0],["single",0.22],["clicks",0.5],["arrive",0.78],["about",1.14],["a",1.46],["fifth",1.68],["of",1.84],["a",1.96],["second",2.12],["after",2.4],["you",2.86],["let",3.02],["go,",3.16],["because",3.88],["the",4.12],["component",4.32],["waits",4.76],["to",5.08],["see",5.32],["if",5.58],["a",5.76],["second",5.92],["click",6.16],["is",6.42],["coming.",6.6]],
  x1: [["So,",0],["a",0.84],["component",0.88],["is",1.28],["a",1.5],["folder",1.7],["with",1.98],["a",2.46],["CMakeLists",2.64],["file",3.44],["that",3.82],["says",4.2],["what",4.52],["to",4.72],["compile,",4.9],["what",5.88],["to",5.96],["share",6.1],["and",6.46],["what",6.8],["it",6.94],["needs.",7.06]],
  x1b: [["Your",0],["own",0.26],["components",0.46],["live",1.04],["in",1.38],["the",1.54],["components",1.68],["folder",2.06],["and",2.5],["the",3],["registries",3.14],["go",3.68],["in",3.92],["managed",4.1],["components.",4.54]],
  x1c: [["That's",0],["components,",0.44],["and",1.52],["the",1.74],["registry.",1.88]],
  x2: [["Next",0],["up,",0.26],["menu",0.92],["config.",1.06]],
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
  own: 2.0,
  register: 2.4,
  requires: 2.2,
  registry: 2.0,
  download: 2.2,
  usecode: 1.8,
  device: 1.8,
  callbacks: 2.0,
  run: 2.6,
  payoff: 5.4,
};
const dur = (id: string, fallback: number) => SCENE_DUR[id] ?? fallback;
export const SCENES: { id: SceneId; dur: number }[] = (
  [
    ['problem', 60],
    ['answer', 60],
    ['own', 70],
    ['register', 60],
    ['requires', 50],
    ['registry', 60],
    ['download', 70],
    ['usecode', 40],
    ['device', 30],
    ['callbacks', 45],
    ['run', 45],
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
export const COMPONENTS_FRAMES = Math.round(SECONDS * FPS);

// ── code on screen (FACTS.md; the callbacks video's code as it showed it: c-callbacks CODE_BTN / CODE_MINE) ──

/** A line starting with "▸" is a folded block (as an editor folds code): drawn as a chip. */
export const FOLD_BTN = '▸ typedef … press_cb_t;  void watch_button(…) { … }';
export const FOLD_MINE = '▸ typedef … led_t;  void toggle(…) { … }  void blink(…) { … }';

/** main.c at the end of the callbacks video, with the two blocks folded */
export const MAIN_CB = [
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
  FOLD_BTN,
  '',
  FOLD_MINE,
  '',
  'void app_main(void)',
  '{',
  '    led_t led = { .pin = LED, .on = 0 };',
  '    gpio_reset_pin(LED);',
  '    gpio_set_direction(LED, GPIO_MODE_OUTPUT);',
  '    watch_button(BUTTON, toggle, blink, &led);',
  '}',
];
export const MAIN_LINE = { btn: 10, mine: 12, call: 19, inc: 4 };
/** the first try: the button block cut out */
export const MAIN_TRY = MAIN_CB.filter((_, i) => i !== 10 && i !== 11);
/** with the component: one include instead of the block */
export const MAIN_FINAL = [...MAIN_CB.slice(0, 4), '#include "button_helper.h"', ...MAIN_CB.slice(4, 10), ...MAIN_CB.slice(12)];
export const BTN_LINES = 24;

/** the button code (c-callbacks CODE_BTN), the first try's new file */
export const BTN_CODE = [
  'typedef void (*press_cb_t)(void *arg);',
  '',
  'void watch_button(gpio_num_t pin, press_cb_t on_press,',
  '                  press_cb_t on_long_press, void *arg)',
  '{',
  '    gpio_reset_pin(pin);',
  '    gpio_set_direction(pin, GPIO_MODE_INPUT);',
  '    gpio_set_pull_mode(pin, GPIO_PULLUP_ONLY);',
  '    int held = 0;',
  '    while (1) {',
  '        if (gpio_get_level(pin) == 0) {',
  '            held = held + 10;',
  '            if (held == 1000) {',
  '                on_long_press(arg);',
  '            }',
  '        } else if (held > 0) {',
  '            if (held < 1000) {',
  '                on_press(arg);',
  '            }',
  '            held = 0;',
  '        }',
  '        vTaskDelay(pdMS_TO_TICKS(10));',
  '    }',
  '}',
];
/** components/button_helper/button_helper.c (lab/helper) */
export const HELPER_C = ['#include "button_helper.h"', '#include "freertos/FreeRTOS.h"', '#include "freertos/task.h"', '', ...BTN_CODE.slice(2)];
/** components/button_helper/include/button_helper.h (lab/helper) */
export const HELPER_H = [
  '#pragma once',
  '#include "driver/gpio.h"',
  '',
  'typedef void (*press_cb_t)(void *arg);',
  '',
  'void watch_button(gpio_num_t pin, press_cb_t on_press,',
  '                  press_cb_t on_long_press, void *arg);',
];
export const CMAKE_MAIN = ['idf_component_register(SRCS "main.c"', '                       INCLUDE_DIRS ".")'];
export const CMAKE_HELPER = ['idf_component_register(SRCS "button_helper.c"', '                       INCLUDE_DIRS "include"', '                       REQUIRES esp_driver_gpio)'];
/** the button component's CMakeLists.txt, simplified to the parts that matter (FACTS.md) */
export const CMAKE_BUTTON = ['idf_component_register(SRCS "iot_button.c" "button_gpio.c" …', '                       INCLUDE_DIRS include interface', '                       REQUIRES esp_driver_gpio …', '                       PRIV_REQUIRES esp_timer)'];
/** main/idf_component.yml as add-dependency wrote it (lab/registry), comments shortened */
export const YML = [
  '## IDF Component Manager Manifest File',
  'dependencies:',
  '  ## Required IDF version',
  '  idf:',
  "    version: '>=4.1.0'",
  '  # # Put list of dependencies here',
  '  # …',
  '  espressif/button: ^4.2.3',
];

/** main.c with espressif/button (lab/registry/main/main.c, same line breaks), led_t/toggle/blink folded */
export const REG_FULL = [
  '#include "driver/gpio.h"',
  '#include "esp_log.h"',
  '#include "freertos/FreeRTOS.h"',
  '#include "freertos/task.h"',
  '#include "iot_button.h"',
  '#include "button_gpio.h"',
  '',
  '#define LED    GPIO_NUM_2',
  '#define BUTTON GPIO_NUM_18',
  '',
  'static const char *TAG = "button";',
  '',
  '▸ typedef … led_t;  void toggle(void *button, void *arg) { … }  void blink(…) { … }',
  '',
  'void app_main(void)',
  '{',
  '    static led_t led = { .pin = LED, .on = 0 };',
  '    gpio_reset_pin(LED);',
  '    gpio_set_direction(LED, GPIO_MODE_OUTPUT);',
  '',
  '    button_config_t btn_cfg = { .long_press_time = 1000 };',
  '    button_gpio_config_t gpio_cfg = { .gpio_num = BUTTON,',
  '                                      .active_level = 0 };',
  '    button_handle_t btn = NULL;',
  '    ESP_ERROR_CHECK(iot_button_new_gpio_device(&btn_cfg, &gpio_cfg, &btn));',
  '',
  '    ESP_ERROR_CHECK(iot_button_register_cb(btn, BUTTON_SINGLE_CLICK,',
  '                                           NULL, toggle, &led));',
  '    ESP_ERROR_CHECK(iot_button_register_cb(btn, BUTTON_LONG_PRESS_START,',
  '                                           NULL, blink, &led));',
  '}',
];
export const REG_LINE = { incIot: 4, incGpio: 5, fold: 12, led: 16, cfg: 20, gpioCfg: 21, gpioCfg2: 22, handle: 23, dev: 24, gap: 25, cb1: 26, cb1b: 27, cb2: 28, cb2b: 29 };
/** before `static` (the run scene adds it) */
export const REG_LED_PLAIN = '    led_t led = { .pin = LED, .on = 0 };';
/** toggle and blink with the component's two arguments (the callbacks scene shows the change) */
export const TOGGLE_OLD = ['void toggle(void *arg)', 'void blink(void *arg)'];
export const TOGGLE_NEW = ['void toggle(void *button, void *arg)', 'void blink(void *button, void *arg)'];

// ── real output (lab/logs, FACTS.md "Lab"; paths shortened with …) ─────────

export const ERR_IMPLICIT = [
  "…/main/main.c: In function 'app_main':",
  "…/main/main.c:38:5: error: implicit declaration of function 'watch_button'",
  '   38 |     watch_button(BUTTON, toggle, blink, &led);',
  '      |     ^~~~~~~~~~~~',
];
export const ERR_UNDEF = ["…/ld: …(main.c.obj):(.literal.app_main+0x8): undefined reference to `watch_button'", 'collect2: error: ld returned 1 exit status'];
export const ERR_GPIO_H = [
  'In file included from …/button_helper/button_helper.c:1:',
  '…/button_helper/include/button_helper.h:2:10: fatal error: driver/gpio.h: No such file or directory',
  '    2 | #include "driver/gpio.h"',
  '      |          ^~~~~~~~~~~~~~~',
  'compilation terminated.',
];
export const ERR_HELPER_H = ['…/button_helper/button_helper.c:1:10: fatal error: button_helper.h: No such file or directory', '    1 | #include "button_helper.h"', '      |          ^~~~~~~~~~~~~~~~~'];
export const ERR_PTR = [
  "…/main/main.c:48:50: error: passing argument 4 of 'iot_button_register_cb' from incompatible pointer type",
  '   48 |                                            NULL, toggle, &led));',
  '      |                                                  ^~~~~~',
  "…/iot_button.h:107:129: note: expected 'button_cb_t' {aka 'void (*)(void *, void *)'} but argument is of type 'void (*)(void *)'",
];
export const ADD_DEP = [
  'Executing action: add-dependency',
  'NOTE: Created "…/button_project/main/idf_component.yml"',
  'NOTE: Successfully added dependency "espressif/button": "^4.2.3" to component "main"',
  'Done',
];
export const BUILD_DEPS = [
  "NOTE: Dependencies lock doesn't exist, solving dependencies.",
  'NOTE: Updating lock file at …/button_project/dependencies.lock',
  'NOTE: Processing 3 dependencies:',
  'NOTE: [1/3] espressif/button (4.2.3)',
  'NOTE: [2/3] espressif/cmake_utilities (1.4.1)',
  'NOTE: [3/3] idf (6.1.0)',
];
/** lab h1: the helper as a component (same lines as the callbacks video's run) */
export const LOG_HELPER = [
  { t: 2.713, text: 'I (2713) button: short press: LED 1' },
  { t: 3.663, text: 'I (3663) button: short press: LED 0' },
  { t: 5.503, text: 'I (5503) button: long press: blink' },
  { t: 6.713, text: 'I (6713) button: short press: LED 1' },
];
/** lab r1: espressif/button */
export const LOG_REGISTRY = [
  { t: 1.524, text: 'I (1524) button: IoT Button Version: 4.2.3' },
  { t: 1.524, text: 'I (1524) main_task: Returned from app_main()' },
  { t: 2.914, text: 'I (2914) button: short press: LED 1' },
  { t: 3.864, text: 'I (3864) button: short press: LED 0' },
  { t: 5.524, text: 'I (5524) button: long press: blink' },
  { t: 6.914, text: 'I (6914) button: short press: LED 1' },
];
/** the simulated presses (ms since the scheduler started; lab/sim/lab_presses) and each run's start */
export const PRESSES_MS: [number, number][] = [
  [1000, 1200],
  [2000, 2150],
  [3000, 4500],
  [5000, 5200],
];
export const RUN_START_HELPER = 1.513; // "Calling app_main()" in h1
export const RUN_START_REGISTRY = 1.524; // r1 ("Calling app_main()")
/** ESP-IDF's components in this project's build (lab h2 "-- Components:"; main and button_helper are the project's own) */
export const IDF_COMPONENTS = 'app_trace app_update bootloader bootloader_support bt cmock console cxx driver efuse esp-tls esp_adc esp_app_format esp_asrc_adapter esp_blockdev esp_blockdev_util esp_bootloader_format esp_coex esp_common esp_driver_ana_cmpr esp_driver_bitscrambler esp_driver_cam esp_driver_cordic esp_driver_dac esp_driver_dma esp_driver_gpio esp_driver_gptimer esp_driver_i2c esp_driver_i2s esp_driver_i3c esp_driver_isp esp_driver_jpeg esp_driver_ledc esp_driver_mcpwm esp_driver_parlio esp_driver_pcnt esp_driver_ppa esp_driver_rmt esp_driver_sd_intf esp_driver_sdio esp_driver_sdm esp_driver_sdmmc esp_driver_sdspi esp_driver_spi esp_driver_touch_sens esp_driver_tsens esp_driver_twai esp_driver_uart esp_driver_usb_serial_jtag esp_eth esp_event esp_gdbstub esp_hal_ana_cmpr esp_hal_ana_conv esp_hal_asrc esp_hal_cam esp_hal_clock esp_hal_cordic esp_hal_dma esp_hal_emac esp_hal_gpio esp_hal_gpspi esp_hal_i2c esp_hal_i2s esp_hal_i3c esp_hal_ieee802154 esp_hal_jpeg esp_hal_lcd esp_hal_ledc esp_hal_mcpwm esp_hal_mspi esp_hal_parlio esp_hal_pcnt esp_hal_pmu esp_hal_ppa esp_hal_regi2c esp_hal_rmt esp_hal_rtc_timer esp_hal_sd esp_hal_security esp_hal_systimer esp_hal_timg esp_hal_touch_sens esp_hal_twai esp_hal_uart esp_hal_usb esp_hal_wdt esp_hid esp_http_client esp_http_server esp_https_ota esp_https_server esp_hw_support esp_lcd esp_libc esp_local_ctrl esp_mm esp_netif esp_netif_stack esp_partition esp_phy esp_pm esp_psram esp_ringbuf esp_rom esp_security esp_stdio esp_system esp_timer esp_trace esp_usb_cdc_rom_console esp_wifi espcoredump esptool_py fatfs freertos hal heap http_parser ieee802154 log lwip main mbedtls nvs_flash nvs_sec_provider openthread partition_table perfmon protobuf-c protocomm pthread rt sdmmc soc spi_flash spiffs tcp_transport ulp unity vfs wear_levelling wpa_supplicant xtensa'
  .split(' ');

// ── 1. the problem ─────────────────────────────────────────────────────────

export const PROBLEM = {
  want: at('p1'),
  own: w('p1', 'own'),
  yours: w('p1', 'your'),
  piece: w('p2', 'piece'),
  next: w('p2', 'next'),
  /** the first try: the fold flies out of main.c into the new file */
  tryIn: at('p3'),
  cut: w('p3', 'cut'),
  paste: w('p3', 'paste'),
  newFile: w('p3', 'called'),
  shorter: w('p4', 'shorter'),
  build: w('p4', 'build'),
  stops: w('p5', 'stops'),
  implicit: w('p5', 'implicit'),
  know: w('p5', 'know'),
  last: w('p6', 'last'),
  joins: w('p6', 'joins'),
  undefined: w('p6', 'undefined'),
  nothing: w('p6', 'Nothing'),
  question: at('p7'),
  captions: [
    { at: at('p1'), text: 'the button code (from the callbacks video) in a place of its own · main.c keeps only your code' },
    { at: at('p3'), text: 'first try: cut the button code into a new file, button_helper.c' },
    { at: at('p5'), text: '✗ main.c no longer knows watch_button' },
    { at: at('p6'), text: '✗ and nothing compiles button_helper.c' },
    { at: at('p7'), text: 'how do you tell the build about new code?' },
  ] as Caption[],
};

// ── 2. the answer ──────────────────────────────────────────────────────────

export const ANSWER = {
  box: at('a1'),
  label: w('a1', 'label'),
  leaflet: w('a1', 'leaflet'),
  side: w('a1', 'side'),
  batteries: w('a1', 'batteries'),
  boxes: w('a2', 'boxes'),
  components: w('a2', 'components'),
  folder: w('a2', 'folder'),
  cmake: w('a2', 'file'),
  mainIn: at('a3'),
  already: w('a3', 'already'),
  register: w('a3', 'call'),
  srcs: w('a3', 'list'),
  only: w('a3', 'only'),
  why: at('a4'),
  list: w('a4', 'list'),
  idfIn: at('a5'),
  gpio: w('a5', 'GPIO'),
  logging: w('a5', 'logging'),
  freertos: w('a5', 'each', 0, -1.6),
  hundred: w('a5', 'over'),
  hero: at('a6'),
  heroWord: w('a6', 'component', 1),
  package: w('a6', 'package'),
  captions: [
    { at: at('a1'), text: 'a boxed gadget: the label says what’s inside · the leaflet how to use it · the side what else it needs' },
    { at: at('a2'), text: 'component = a folder of code + its CMakeLists.txt (the label)' },
    { at: at('a3'), text: 'main is a component: idf_component_register(SRCS "main.c" …)' },
    { at: at('a4'), text: 'button_helper.c sat in main/, but not on main’s list → never compiled' },
    { at: at('a5'), text: 'ESP-IDF is components too: 143 of them in this build' },
    { at: at('a6'), text: 'component = a package of code that you add to your project' },
  ] as Caption[],
};

// ── 3. your own component ─────────────────────────────────────────────────

export const OWN = {
  tree: at('o1'),
  components: w('o1', 'components'),
  helper: w('o1', 'button', 0),
  three: w('o2', 'three'),
  code: w('o2', 'file', 1),
  header: w('o2', 'header'),
  cmake: w('o2', 'own'),
  cFile: at('o3'),
  unchanged: w('o3', 'unchanged'),
  includes: w('o3', 'includes'),
  hFile: at('o4'),
  leaflet: w('o4', 'leaflet'),
  decl: w('o5', 'declaration'),
  semicolon: w('o5', 'semicolon'),
  name: w('o5', 'name'),
  takes: w('o5', 'takes'),
  back: w('o5', 'back'),
  typedef: w('o6', 'typ'),
  gpioInc: w('o6', 'include'),
  numT: w('o6', 'uses'),
  pragma: w('o7', 'pragma'),
  twice: w('o7', 'twice'),
  mainC: at('o8'),
  oneLine: w('o8', 'one'),
  vscode: at('o9'),
  command: w('o9', 'command'),
  captions: [
    { at: at('o1'), text: 'components/button_helper/ — the folder is the component’s name' },
    { at: at('o3'), text: 'button_helper.c = the button code, unchanged + its includes' },
    { at: at('o4'), text: 'the header = the leaflet: the file you include to use it' },
    { at: at('o5'), text: 'declaration = the first line + ; → its name, what it takes, what it gives back' },
    { at: at('o7'), text: '#pragma once → read the header only once' },
    { at: at('o8'), text: 'main.c: 24 lines → #include "button_helper.h"' },
    { at: at('o9'), text: 'VS Code: ESP-IDF: Create New ESP-IDF Component' },
  ] as Caption[],
};

// ── 4. idf_component_register ─────────────────────────────────────────────

export const REGISTER = {
  code: 'idf_component_register(SRCS "button_helper.c" INCLUDE_DIRS "include" REQUIRES esp_driver_gpio)',
  run: w('c1', 'register'),
  args: [
    { token: 'SRCS "button_helper.c"', at: w('c2', 'compile'), title: 'SRCS', value: 'button_helper.c', sub: 'the files to compile' },
    { token: 'INCLUDE_DIRS "include"', at: w('c3', 'folder'), title: 'INCLUDE_DIRS', value: 'include/', sub: 'headers others may include' },
    { token: 'REQUIRES esp_driver_gpio', at: w('c4', 'needs'), title: 'REQUIRES', value: 'esp_driver_gpio', sub: 'what else it needs' },
  ],
  views: { srcs: at('c2'), inc: at('c3'), req: at('c4'), main: at('c5'), run: at('c6') },
  srcs: { compile: w('c2', 'compile'), missing: w('c2', 'missing') },
  inc: { holds: w('c3', 'holds'), other: w('c3', 'other'), folder: w('c3', 'include', 1) },
  req: { batteries: w('c4', 'batteries'), header: w('c4', 'header'), gpio: w('c4', 'driver', 1) },
  main: { list: w('c5', 'list'), every: w('c5', 'every') },
  runv: { build: w('c6', 'build'), run: w('c6', 'run'), same: w('c7', 'same'), home: w('c7', 'home') },
  captions: [
    { at: at('c1'), text: 'components/button_helper/CMakeLists.txt: one call, three parts' },
    { at: at('c2'), text: 'SRCS → the files to compile (the first try’s missing step)' },
    { at: at('c3'), text: 'INCLUDE_DIRS → the folder with the header others may include' },
    { at: at('c4'), text: 'REQUIRES → the components it needs: the header includes driver/gpio.h → esp_driver_gpio' },
    { at: at('c5'), text: 'main can use every component in the build, without listing it' },
    { at: at('c6'), text: 'same presses, same log — the button code just lives somewhere else' },
  ] as Caption[],
};
/** the run in the register scene starts on "run" and plays the simulated presses in real time */
export const REG_RUN_T0 = () => REGISTER.runv.run + 0.6;

// ── 5. REQUIRES / PRIV_REQUIRES ───────────────────────────────────────────

export const REQUIRES = {
  views: { kinds: at('r1'), mistake1: at('r4'), mistake2: at('r5') },
  two: w('r1', 'two'),
  req: w('r1', 'REQUIRES'),
  anyone: w('r1', 'anyone'),
  priv: at('r2'),
  inside: w('r2', 'inside'),
  ours: at('r3'),
  under: w('r3', 'under'),
  out: w('r4', 'out'),
  stops: w('r4', 'stops'),
  sees: w('r4', 'sees'),
  incOut: w('r5', 'out'),
  nobody: w('r5', 'nobody'),
  err2: w('r5', 'button', 1),
  captions: [
    { at: at('r1'), text: 'REQUIRES = what your header includes → whoever includes your header gets it too' },
    { at: at('r2'), text: 'PRIV_REQUIRES = what only your .c files use → stays inside' },
    { at: at('r4'), text: 'no REQUIRES → driver/gpio.h: No such file or directory (fix: REQUIRES esp_driver_gpio)' },
    { at: at('r5'), text: 'no INCLUDE_DIRS → button_helper.h: No such file or directory (fix: INCLUDE_DIRS "include")' },
  ] as Caption[],
};

// ── 6. the registry ───────────────────────────────────────────────────────

export const REGISTRY = {
  views: { limits: at('g1'), catalogue: at('g3'), page: at('g4'), add: at('g5'), version: at('g6'), yml: at('g7') },
  simple: w('g1', 'simple'),
  double: w('g1', 'double'),
  returns: w('g1', 'returns'),
  stuck: w('g1', 'stuck'),
  careful: w('g2', 'apart'),
  written: w('g2', 'written'),
  download: w('g2', 'download'),
  catalogue: w('g3', 'catalog'),
  registryWord: w('g3', 'Registry'),
  url: w('g3', 'at'),
  pageButton: w('g4', 'button'),
  latest: w('g4', 'latest'),
  command: w('g4', 'command'),
  run: w('g5', 'run'),
  caret: w('g5', 'caret'),
  publishes: w('g6', 'publishes'),
  name: w('g6', 'name'),
  newer: w('g6', 'newer'),
  never: w('g6', 'never'),
  change: w('g6', 'change'),
  writes: w('g7', 'writes'),
  list: w('g7', 'list'),
  last: w('g7', 'last'),
  captions: [
    { at: at('g1'), text: 'your helper: ✗ no double click · ✗ never returns (app_main is stuck in it)' },
    { at: at('g3'), text: 'registry = Espressif’s online catalogue of components · components.espressif.com' },
    { at: at('g4'), text: 'espressif/button · version 4.2.3 (page fetched 29 Nov 2026)' },
    { at: at('g5'), text: 'idf.py add-dependency "espressif/button^4.2.3"' },
    { at: at('g6'), text: '^4.2.3 = 4.2.3 or any newer 4.x · never 5 (a new first number can change how you call it)' },
    { at: at('g7'), text: 'main/idf_component.yml = the list of components main needs' },
  ] as Caption[],
};

// ── 7. what the build downloads ───────────────────────────────────────────

export const DOWNLOAD = {
  views: { fetch: at('d1'), tree: at('d3'), receipt: at('d4'), git: at('d5'), button: at('d7') },
  nothing: w('d1', 'Nothing'),
  next: w('d1', 'next'),
  fetches: w('d1', 'fetches'),
  three: w('d2', 'three'),
  button: w('d2', 'button'),
  small: w('d2', 'small'),
  idf: w('d2', 'which'),
  folder: w('d3', 'folder'),
  lock: w('d3', 'file'),
  shopping: w('d4', 'shopping'),
  receipt0: w('d4', 'receipt'),
  list: w('d4', 'list', 1),
  receipt: w('d4', 'receipt', 1),
  exactly: w('d4', 'exactly'),
  git: w('d5', 'keep'),
  saves: w('d5', 'saves'),
  same: w('d5', 'same'),
  out: w('d6', 'out'),
  again: w('d6', 'again'),
  lost: w('d6', 'lost'),
  copy: w('d6', 'copy'),
  open: at('d7'),
  header: w('d7', 'header'),
  req: w('d7', 'REQUIRES'),
  timer: w('d7', 'timer'),
  priv: w('d7', 'timer', 1),
  captions: [
    { at: at('d1'), text: 'the next build reads the list and downloads from the registry' },
    { at: at('d3'), text: 'managed_components/ = the downloads · dependencies.lock = the exact versions' },
    { at: at('d4'), text: 'idf_component.yml = the shopping list · dependencies.lock = the receipt' },
    { at: at('d5'), text: 'git: keep idf_component.yml + dependencies.lock · leave managed_components out' },
    { at: at('d7'), text: 'espressif/button is a component like yours: REQUIRES for its header · PRIV_REQUIRES for its code' },
  ] as Caption[],
};

// ── 8. main.c with the component ──────────────────────────────────────────

export const USECODE = {
  views: { structs: at('u2') },
  headers: w('u1', 'includes'),
  iot: w('u1', 'button', 1),
  gpioH: w('u1', 'button', 2),
  structs: w('u2', 'structs'),
  name: w('u2', 'name'),
  long: w('u3', 'long'),
  thousand: w('u3', 'thousand'),
  short: w('u3', 'short'),
  zero: w('u3', 'zero'),
  pin: w('u4', 'pin'),
  active: w('u4', 'active'),
  reads: w('u4', 'reads'),
  captions: [
    { at: at('u1'), text: 'the button component’s headers: iot_button.h · button_gpio.h' },
    { at: at('u2'), text: 'its settings: two structs, filled in by name' },
    { at: at('u3'), text: '.long_press_time = 1000 ms · .short_press_time left out → 0 → the default (180 ms)' },
    { at: at('u4'), text: '.gpio_num = BUTTON · .active_level = 0 (pressed reads 0)' },
  ] as Caption[],
};

// ── 9. iot_button_new_gpio_device ─────────────────────────────────────────

export const DEVICE = {
  code: 'iot_button_new_gpio_device(&btn_cfg, &gpio_cfg, &btn)',
  run: w('v1', 'device'),
  args: [
    { token: '&btn_cfg', at: w('v1', 'both'), title: 'settings', value: '&btn_cfg', sub: 'the long press time' },
    { token: '&gpio_cfg', at: w('v1', 'address'), title: 'the pin', value: '&gpio_cfg', sub: 'pin · active level' },
    { token: '&btn', at: w('v2', 'address'), title: 'handle', value: '&btn', sub: 'filled in by the call' },
  ],
  views: { addr: at('v1'), handle: at('v2'), pin: at('v3') },
  handle: { writes: w('v2', 'writes'), name: w('v2', 'name'), other: w('v2', 'other') },
  pin: { input: w('v3', 'input'), pull: w('v3', 'pull'), err: w('v3', 'returns'), check: w('v3', 'inside') },
  captions: [
    { at: at('v1'), text: 'both settings structs, by their address (as in the pointers video)' },
    { at: at('v2'), text: 'handle = a name for your button that the other calls take' },
    { at: at('v3'), text: 'it sets the pin up itself (input, pull-up) · returns esp_err_t → ESP_ERROR_CHECK' },
  ] as Caption[],
};

// ── 10. iot_button_register_cb ────────────────────────────────────────────

export const CALLBACKS = {
  code: 'iot_button_register_cb(btn, BUTTON_SINGLE_CLICK, NULL, toggle, &led)',
  run: w('k1', 'register'),
  args: [
    { token: 'btn', at: w('k1', 'button', 1), title: 'button', value: 'btn', sub: 'the handle' },
    { token: 'BUTTON_SINGLE_CLICK', at: w('k1', 'event'), title: 'event', value: 'SINGLE_CLICK', sub: 'when to call' },
    { token: 'NULL', at: w('k1', 'extra'), title: 'extra', value: 'NULL', sub: 'none here' },
    { token: 'toggle', at: w('k1', 'function'), title: 'callback', value: 'toggle', sub: 'your function' },
    { token: '&led', at: w('k1', 'arg'), title: 'arg', value: '&led', sub: 'handed back' },
  ],
  views: { twice: at('k2'), sig: at('k3'), err: at('k4') },
  twice: { single: w('k2', 'single'), long: w('k2', 'long'), led: w('k2', 'address') },
  sig: { two: w('k3', 'two'), first: w('k3', 'first'), param: w('k3', 'parameter') },
  err: { leave: w('k4', 'Leave'), stops: w('k4', 'stops'), mistake: w('k4', 'mistake') },
  captions: [
    { at: at('k1'), text: 'one callback per call: button · event · extra settings (NULL = none) · your function · your arg' },
    { at: at('k2'), text: 'toggle on a single click · blink at the start of a long press' },
    { at: at('k3'), text: 'its callbacks: (void *button, void *arg) — which button, then your arg' },
    { at: at('k4'), text: 'one argument → build error: incompatible pointer type' },
  ] as Caption[],
};

// ── 11. the run ───────────────────────────────────────────────────────────

export const RUN = {
  returns: w('n1', 'returns'),
  five: w('n1', 'five'),
  background: w('n1', 'background'),
  still: w('n2', 'still'),
  static: w('n2', 'static'),
  alive: w('n2', 'alive'),
  run: at('n3'),
  /** the monitor plays the real run from here (QEMU's clock, real time) */
  t0: w('n3', 'presses', 0, 0.6),
  straight: w('n4', 'straight'),
  long: w('n4', 'long'),
  fifth: w('n5', 'fifth'),
  waits: w('n5', 'waits'),
  second: w('n5', 'second', 1),
  captions: [
    { at: at('n1'), text: 'app_main returns: the component checks the button every 5 ms in the background' },
    { at: at('n2'), text: 'static → led stays alive after app_main returns' },
    { at: at('n3'), text: 'the same presses (simulated in QEMU)' },
    { at: at('n5'), text: 'a single click lands ~0.19 s after you let go: it waits for a possible second click' },
  ] as Caption[],
};

// ── 12. payoff ────────────────────────────────────────────────────────────

const PAY_LINE = at('x1c');
export const PAYOFF = {
  compile: w('x1', 'compile'),
  share: w('x1', 'share'),
  needs: w('x1', 'needs'),
  line: PAY_LINE,
  recap: [
    { at: PAY_LINE + 1.0, k: 'idf_component_register(SRCS … INCLUDE_DIRS … REQUIRES …)', v: 'what to compile · share · need' },
    { at: PAY_LINE + 1.35, k: 'components/<name>/', v: 'your own components' },
    { at: PAY_LINE + 1.7, k: 'idf.py add-dependency "espressif/button^4.2.3"', v: 'from the registry → managed_components/' },
    { at: PAY_LINE + 2.05, k: 'idf_component.yml + dependencies.lock', v: 'keep in git · not managed_components' },
  ],
  next: w('x2', 'Next'),
};

// ── voiceover ─────────────────────────────────────────────────────────────

/** `text` is the script as written; `say` is what the TTS reads, if different (the clone's
 *  spellings, as in the earlier Core skills videos: "G P I O", "E S P error T", "main dot C");
 *  `pause` the silence before it */
export type VoLine = { id: string; scene: SceneId; at: number; text: string; say?: string; pause?: number };
export const VOICE = 'chatterbox:mair';
const L = (id: string, scene: SceneId, text: string, o: { say?: string; pause?: number } = {}): VoLine => ({ id, scene, at: at(id), text, ...o });

export const VO: VoLine[] = [
  // 1 · problem: the want, the first try (cut and paste), two real build errors
  L('p1', 'problem', "Let's say you want the button code from the callbacks video in a place of its own, so that main.c only holds your own code.", { say: "Let's say you want the button code from the callbacks video in a place of its own, so that main dot C only holds your own code.", pause: 0.8 }),
  L('p2', 'problem', 'And you want that button code in one piece, so you can take it to your next project, and use it there as it is.', { pause: 0.6 }),
  L('p3', 'problem', 'The obvious first try is to cut the button code out of main.c, and paste it into a new file beside it, called button_helper.c.', { say: 'The obvious first try is to cut the button code out of main dot C, and paste it into a new file beside it, called button helper dot C.', pause: 0.9 }),
  L('p4', 'problem', "main.c is twenty-four lines shorter now. Let's build it.", { say: "Main dot C is twenty-four lines shorter now. Let's build it.", pause: 0.6 }),
  L('p5', 'problem', "The build stops with an error: implicit declaration of function watch_button. main.c doesn't know what watch_button is anymore.", { say: "The build stops with an error: implicit declaration of function watch button. Main dot C doesn't know what watch button is anymore.", pause: 1.0 }),
  L('p6', 'problem', 'And even if main.c knew it, the last step of the build, which joins all the compiled pieces into one program, would say: undefined reference to watch_button. Nothing compiled the new file.', { say: 'And even if main dot C knew it, the last step of the build, which joins all the compiled pieces into one program, would say: undefined reference to watch button. Nothing compiled the new file.', pause: 0.8 }),
  L('p7', 'problem', 'So how do you tell the build about a new piece of code?', { pause: 0.8 }),
  // 2 · answer: a boxed gadget → a component; main is one; ESP-IDF is built of them
  L('a1', 'answer', "Think of a gadget that comes in a box. The label says what's inside, the leaflet shows you how to use it, and the side says what else you need, like batteries.", { pause: 0.6 }),
  L('a2', 'answer', 'ESP-IDF builds your program from boxes like that, called components. A component is a folder of code, with a file called CMakeLists.txt, which is its label.', { say: 'ESP-IDF builds your program from boxes like that, called components. A component is a folder of code, with a file called C make lists, which is its label.', pause: 0.9 }),
  L('a3', 'answer', 'The main folder of your project is already a component. Its CMakeLists.txt registers it with one call, idf_component_register, and its list of files to compile, called SRCS, holds only main.c.', { say: 'The main folder of your project is already a component. Its C make lists file registers it with one call, I D F component register, and its list of files to compile, called S R C S, holds only main dot C.', pause: 0.8 }),
  L('a4', 'answer', "That's why the new file was never compiled: it sat in main's folder, but it wasn't on main's list.", { pause: 0.5 }),
  L('a5', 'answer', "ESP-IDF itself is built the same way. The GPIO driver, logging, and FreeRTOS are each a component, and this project's build uses over a hundred and forty of them.", { say: "ESP-IDF itself is built the same way. The G P I O driver, logging, and free R-T-O-S, are each a component. And this project's build uses over a hundred and forty of them.", pause: 0.9 }),
  L('a6', 'answer', 'So the answer is a component of its own for the button code. A component is a package of code that you add to your project.', { pause: 0.9 }),
  // 3 · own: the folder, the three files, the header and the declaration, main.c's one line
  L('o1', 'own', 'In your project folder, make a folder called components. Inside it, make one named after your component: button_helper.', { say: 'In your project folder, make a folder called components. Inside it, make one named after your component: button helper.', pause: 0.6 }),
  L('o2', 'own', 'It holds three files: a file of code, a header, and its own CMakeLists.txt.', { say: 'It holds three files: a file of code, a header, and its own C make lists file.', pause: 0.5 }),
  L('o3', 'own', 'button_helper.c is the button code you cut out of main.c, unchanged. At the top, it includes its own header, and the two FreeRTOS headers that vTaskDelay needs.', { say: 'Button helper dot C is the button code you cut out of main dot C, unchanged. At the top, it includes its own header, and the two Free R-TOS headers that V-Task Delay needs.', pause: 0.8 }),
  L('o4', 'own', 'The header is the leaflet. As in the pointers video, a header is the file you include to use something.', { pause: 0.8 }),
  L('o5', 'own', "This one holds the declaration of watch_button: its first line, with a semicolon instead of the body. It tells other code the function's name, what it takes, and what it gives back.", { say: "This one holds the declaration of watch button: its first line, with a semicolon instead of the body. It tells other code the function's name, what it takes, and what it gives back.", pause: 0.6 }),
  L('o6', 'own', 'Above it is the typedef for press_cb_t, from the callbacks video, and an include for driver/gpio.h, because the declaration uses gpio_num_t.', { say: 'Above it is the typedef for press C B T, from the callbacks video, and an include for driver slash G P I O dot H, because the declaration uses G P I O num T.', pause: 0.6 }),
  L('o7', 'own', "At the very top, the line pragma once means that the header is only read once, even if it's included twice.", { say: "At the very top, the line, pragma once, means that the header is only read once, even if it's included twice.", pause: 0.5 }),
  L('o8', 'own', 'Back in main.c, the twenty-four lines you cut are now one line: include button_helper.h.', { say: 'Back in main dot C, the twenty-four lines you cut are now one line: include button helper dot H.', pause: 0.9 }),
  L('o9', 'own', 'In VS Code, the command ESP-IDF: Create New ESP-IDF Component makes a folder like this for you, ready to fill in.', { say: 'In VS Code, the command, ESP-IDF, Create New ESP-IDF Component, makes a folder like this for you, ready to fill in.', pause: 0.8 }),
  // 4 · register: the Explainer, one card per part
  L('c1', 'register', "The label is button_helper's own CMakeLists.txt. It's one call to idf_component_register, with three parts.", { say: "The label is button helper's own C make lists file. It's one call to I D F component register, with three parts.", pause: 0.6 }),
  L('c2', 'register', 'SRCS lists the files to compile. Here, it\'s button_helper.c, which is the step the first try was missing.', { say: "S R C S lists the files to compile. Here, it's button helper dot C, which is the step the first try was missing.", pause: 0.8 }),
  L('c3', 'register', 'INCLUDE_DIRS names the folder that holds the header, so that other components can include it. Here, that\'s the include folder.', { say: "Include dirs names the folder that holds the header, so that other components can include it. Here, that's the include folder.", pause: 0.8 }),
  L('c4', 'register', 'And REQUIRES lists the other components this one needs, like the batteries on the box. The header includes driver/gpio.h, so it needs esp_driver_gpio, the GPIO driver.', { say: 'And requires lists the other components this one needs, like the batteries on the box. The header includes driver slash G P I O dot H, so it needs E S P driver G P I O, the G P I O driver.', pause: 0.8 }),
  L('c5', 'register', "main doesn't have to list button_helper. The main component can use every component in the build, without asking.", { say: "Main doesn't have to list button helper. The main component can use every component in the build, without asking.", pause: 0.8 }),
  L('c6', 'register', "Let's build it, and run it with the same button presses as in the callbacks video.", { pause: 0.8 }),
  L('c7', 'register', "The log is the same as before, line for line. Only the button code's home has changed.", { pause: 4.4 }),
  // 5 · requires: public vs private, then two build errors
  L('r1', 'requires', 'There are two ways to say what a component needs. REQUIRES is for what your header includes, so anyone who includes your header gets it too.', { say: 'There are two ways to say what a component needs. Requires is for what your header includes, so anyone who includes your header gets it too.', pause: 0.6 }),
  L('r2', 'requires', 'PRIV_REQUIRES, short for private requires, is for what only your .c files use. It stays inside your component.', { say: 'P R I V requires, short for private requires, is for what only your dot C files use. It stays inside your component.', pause: 0.6 }),
  L('r3', 'requires', "button_helper's header includes driver/gpio.h, so the GPIO driver goes under REQUIRES.", { say: "Button helper's header includes driver slash G P I O dot H, so the G P I O driver goes under requires.", pause: 0.8 }),
  L('r4', 'requires', "Leave the REQUIRES line out, and the build stops: driver/gpio.h, no such file or directory. A component only sees another component's headers once it says it needs it.", { say: "Leave the requires line out, and the build stops: driver slash G P I O dot H, no such file or directory. A component only sees another component's headers once it says it needs it.", pause: 1.0 }),
  L('r5', 'requires', 'Leave out INCLUDE_DIRS instead, and nobody can find your header, not even button_helper.c: button_helper.h, no such file or directory.', { say: 'Leave out include dirs instead, and nobody can find your header, not even button helper dot C: button helper dot H, no such file or directory.', pause: 1.0 }),
  // 6 · registry: the helper's limits, the catalogue, the page, add-dependency, the version, the file
  L('g1', 'registry', "Your helper works, but it's simple. It can't spot a double click, and it never returns, so app_main is stuck inside it.", { say: "Your helper works, but it's simple. It can't spot a double click, and it never returns, so app main is stuck inside it.", pause: 1.0 }),
  L('g2', 'registry', 'Telling presses apart well is harder than it looks, and someone has already written that code, as a component you can download.', { pause: 0.6 }),
  L('g3', 'registry', 'Espressif keeps an online catalogue of components, called the ESP Component Registry, at components.espressif.com.', { say: 'Espressif keeps an online catalogue of components, called the E S P Component Registry, at components dot espressif dot com.', pause: 0.8 }),
  L('g4', 'registry', 'Its page for espressif/button shows the latest version, four point two point three, and the command that adds it to your project.', { say: 'Its page for Espressif slash button shows the latest version, four point two point three, and the command that adds it to your project.', pause: 0.8 }),
  L('g5', 'registry', 'So, in your project folder, you run idf.py add-dependency, with espressif/button, caret, four point two point three.', { say: 'So, in your project folder, you run I D F dot P Y, add dependency, with espressif slash button, caret, four point two point three.', pause: 0.8 }),
  L('g6', 'registry', 'espressif is who publishes it, and button is its name. Caret four point two point three means this version, or any newer version four, but never five, because a new first number can change how you call it.', { say: 'Espressif is who publishes it, and button is its name. Caret four point two point three means this version, or any newer version four, but never five, because a new first number can change how you call it.', pause: 0.8 }),
  L('g7', 'registry', "The command writes one file into the main folder, called idf_component.yml. It's the list of components main needs, and its last line is espressif/button.", { say: "The command writes one file into the main folder, called I D F component dot yaml. It's the list of components main needs, and its last line is Espressif slash button.", pause: 0.8 }),
  // 7 · download: the build fetches, the folder and the lock, list vs receipt, git, the component's own CMakeLists
  L('d1', 'download', "Nothing is downloaded yet. On the next build, ESP-IDF reads that list, and fetches what's on it from the registry.", { pause: 0.8 }),
  L('d2', 'download', 'It processes three: the button component, a small component that the button component needs itself, and idf, which is ESP-IDF.', { say: 'It processes three: the button component, a small component that the button component needs itself, and I D F, which is ESP-IDF.', pause: 0.6 }),
  L('d3', 'download', 'The downloads land in a new folder, called managed_components, and the exact versions go into a new file, dependencies.lock.', { say: 'The downloads land in a new folder, called, managed components, and the exact versions go into a new file, dependencies dot lock.', pause: 0.8 }),
  L('d4', 'download', 'Think of a shopping list and a receipt. idf_component.yml is the list: button, four point two point three or newer. dependencies.lock is the receipt: exactly four point two point three.', { say: 'Think of a shopping list, and a receipt. I D F component dot yaml is the list: button, four point two point three, or newer. Dependencies dot lock is the receipt: exactly four point two point three.', pause: 0.8 }),
  L('d5', 'download', 'If you keep your project in git, a tool that saves every version of your code, put the list and the receipt in it, so that every build gets the same versions.', { pause: 0.6 }),
  L('d6', 'download', "But leave managed_components out. The build downloads it again whenever it's missing, so a change you make in there gets lost. To change a downloaded component, copy it into your components folder.", { say: "But leave managed components out. The build downloads it again whenever it's missing, so a change you make in there gets lost. To change a downloaded component, copy it into your components folder.", pause: 0.9 }),
  L('d7', 'download', "Open the button component's folder, and you'll find a CMakeLists.txt, just like yours. Its header includes driver/gpio.h, so REQUIRES has the GPIO driver. Only its code uses a timer, so PRIV_REQUIRES has esp_timer.", { say: "Open the button component's folder, and you'll find a C make lists file, just like yours. Its header includes driver slash G P I O dot H, so requires has the G P I O driver. Only its code uses a timer, so private requires has E S P timer.", pause: 0.9 }),
  // 8 · usecode: main.c with the component: the includes, two settings structs
  L('u1', 'usecode', "Now main.c. Instead of your header, it includes two of the button component's: iot_button.h, and button_gpio.h.", { say: "Now, main dot C. Instead of your header, it includes two of the button component's: I O T button dot H, and button G P I O dot H.", pause: 0.8 }),
  L('u2', 'usecode', "The button's settings come in two structs that you fill in by name, like gpio_config_t in the pointers video.", { say: "The button's settings come in two structs that you fill in by name, like G P I O config T in the pointers video.", pause: 0.6 }),
  L('u3', 'usecode', "button_config_t gets a long press time of a thousand milliseconds, one second, the same as your helper. The short press time is left out, so it's zero, which means the default.", { say: "Button config T gets a long press time of a thousand milliseconds, one second, the same as your helper. The short press time is left out, so it's zero, which means the default.", pause: 0.6 }),
  L('u4', 'usecode', 'button_gpio_config_t gets the pin, and an active level of zero, because pressed reads zero.', { say: 'Button G P I O config T gets the pin, and an active level of zero, because pressed reads zero.', pause: 0.6 }),
  // 9 · device: iot_button_new_gpio_device(&btn_cfg, &gpio_cfg, &btn)
  L('v1', 'device', 'iot_button_new_gpio_device takes both structs by their address.', { say: 'I O T button, new G P I O device, takes both structs, by their address.', pause: 0.6 }),
  L('v2', 'device', 'The third argument is the address of btn, where the call writes a handle: a name for your button, which the other button calls take.', { say: 'The third argument is the address of B T N, where the call writes a handle: a name for your button, which the other button calls take.', pause: 0.6 }),
  L('v3', 'device', 'It sets up the pin for you, as an input with the pull-up on, and it returns an esp_err_t, so it goes inside ESP_ERROR_CHECK.', { say: 'It sets up the pin for you, as an input with the pull up on. And it returns an E S P error T, so it goes inside E S P error check.', pause: 0.6 }),
  // 10 · callbacks: iot_button_register_cb(btn, BUTTON_SINGLE_CLICK, NULL, toggle, &led)
  L('k1', 'callbacks', 'Then iot_button_register_cb hands over one callback. It takes the button, the event, extra settings, which NULL leaves out, your function, and your arg.', { say: 'Then, I O T button register C B hands over one callback. It takes the button, the event, extra settings, which null leaves out, your function, and your arg.', pause: 0.6 }),
  L('k2', 'callbacks', 'You call it twice: toggle for a single click, and blink for the start of a long press, both with the address of led.', { say: 'You call it twice: toggle for a single click, and blink for the start of a long press, both with the address of LED.', pause: 0.8 }),
  L('k3', 'callbacks', 'Its callbacks take two arguments: first which button, then your arg. So toggle and blink both get a new first parameter, called button, which they don\'t use.', { pause: 0.8 }),
  L('k4', 'callbacks', 'Leave them with one argument, and the build stops: incompatible pointer type, the mistake from the callbacks video.', { pause: 0.8 }),
  // 11 · run: static, the run, the timing
  L('n1', 'run', 'One more change. Now app_main returns, because the component checks the button every five milliseconds, in the background.', { say: 'One more change. Now, app main returns, because the component checks the button every five milliseconds, in the background.', pause: 0.8 }),
  L('n2', 'run', 'But the callbacks still use led after that. So led gets the word static, which keeps it alive after app_main has returned.', { say: 'But the callbacks still use LED after that. So LED gets the word static, which keeps it alive, after app main has returned.', pause: 0.6 }),
  L('n3', 'run', "Let's run it, with the same presses.", { pause: 0.8 }),
  L('n4', 'run', "app_main returns straight away, and the presses arrive as before. The long press lands as soon as you've held the button for one second.", { say: "App main returns straight away, and the presses arrive as before. The long press lands as soon as you've held the button for one second.", pause: 4.0 }),
  L('n5', 'run', 'The single clicks arrive about a fifth of a second after you let go, because the component waits to see if a second click is coming.', { pause: 0.8 }),
  // 12 · payoff
  L('x1', 'payoff', 'So, a component is a folder with a CMakeLists.txt that says what to compile, what to share, and what it needs.', { say: 'So, a component is a folder with a C make lists file, that says what to compile, what to share, and what it needs.', pause: 0.8 }),
  L('x1b', 'payoff', "Your own components live in the components folder, and the registry's go in managed_components.", { say: "Your own components live in the components folder, and the registry's go in managed components.", pause: 0.5 }),
  L('x1c', 'payoff', "That's components and the registry.", { say: "That's components, and the registry.", pause: 0.6 }),
  L('x2', 'payoff', 'Next up: menuconfig.', { say: 'Next up: menu config.', pause: 1.2 }),
];
