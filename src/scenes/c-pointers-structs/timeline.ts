/**
 * C primer: pointers and structs — the timeline. Single source of truth for picture AND sound.
 * PURE ESP-IDF: app_main, driver/gpio.h, esp_chip_info.h, ESP_LOGI, vTaskDelay. No Arduino.
 *
 *   problem (count_press gets a copy: the log says 0, 0, 0) → copy (a photocopy; memory as
 *   numbered boxes; the copy) → pointer (&, int *, *count; 1, 2, 3) → struct (a form; fields;
 *   gpio_config_t filled in by name; left-out fields are zero) → gpio_config(&io_conf) (the
 *   address; three calls in one; const; 4 bytes vs 24) → esp_chip_info(&info) (a call fills a
 *   struct; info.cores; forget the & → build error) → -> (log_chip; const) → const char *TAG →
 *   NULL (the crash) → payoff ("Next up: C primer: callbacks")
 *
 * Every time below is SCENE-RELATIVE. Every cue is `w(line, word)` from the generated block
 * (`node scripts/vo-plan.ts c-pointers-structs`). Every log line, address, size and error is
 * real output of ./lab in QEMU (ESP-IDF v6.1); see ./FACTS.md.
 *
 * Import-free on purpose (type-only imports are erased): Node runs it as-is.
 */
import type { Caption } from '../../components/pwm';

export type SceneId = 'problem' | 'copy' | 'pointer' | 'struct' | 'config' | 'chipinfo' | 'arrow' | 'text' | 'nulltrap' | 'payoff';

export const FPS = 30;
export const SECTION = '2-core-skills';
/** Position in its module (intro = 0); prefixes the files in out/<section>/. */
export const NUMBER = 2;

// ── generated: VO plan (node scripts/vo-plan.ts c-pointers-structs) — do not edit by hand ──
export const VO_AT: Record<string, number> = {"p1":0.8,"p2":12.24,"p3":19.28,"p4":27.56,"p5":33.46,"p6":41.38,"c1":0.8,"c2":8.54,"c3":15.24,"c4":24.1,"c5":33.06,"c6":41.52,"c7":49.92,"a1":0.8,"a2":10.22,"a3":18.12,"a4":27.16,"a5":39.36,"a6":48.4,"a7":55.34,"s1":0.8,"s2":12.2,"s3":22.8,"s4":31.92,"s4b":44.22,"s5":52.66,"s6":60.9,"s7":70.24,"s8":79.1,"g1":0.8,"g2":11.8,"g3":21.76,"g4":35.64,"o1":0.8,"o2":11.66,"o3":23.14,"o4":31.06,"r1":0.8,"r2":10.12,"r3":22.96,"r4":27.34,"t1":0.8,"t2":7.2,"t3":16.66,"t4":27.4,"n1":1,"n2":11.2,"n2b":19.14,"n3":26.24,"n4":35.94,"x1":0.6,"x2":12.96};
export const SCENE_DUR: Record<string, number> = {"problem":45.8,"copy":58.92,"pointer":61.18,"struct":91.72,"config":50.72,"chipinfo":41.6,"arrow":39.52,"text":35.82,"nulltrap":46.2,"payoff":20.8};
export const VO_WORDS: Record<string, [string, number][]> = {
  p1: [["Let's",0],["say",0.34],["you",0.46],["want",0.6],["the",0.78],["board",0.96],["to",1.16],["count",1.4],["button",1.68],["presses,",2.06],["like",2.5],["in",2.94],["the",3.1],["GPIO",3.24],["input",3.9],["video.",4.52],["This",5.38],["time",5.6],["though,",5.86],["you",6.52],["want",6.62],["the",6.78],["counting",6.94],["in",7.26],["a",7.46],["function",7.62],["of",7.9],["its",8.12],["own,",8.28],["so",8.92],["that",9.22],["AppMain",9.44],["stays",9.84],["short.",10.26]],
  p2: [["The",0],["obvious",0.18],["first",0.46],["try",0.78],["is",1.04],["a",1.26],["function",1.44],["called",1.72],["countPress.",2.16],["It",3.42],["takes",3.7],["the",3.96],["count",4.14],["as",4.4],["its",4.6],["argument",4.76],["and",5.18],["adds",5.58],["1",5.82],["to",6.08],["it.",6.3]],
  p3: [["Then,",0],["in",0.58],["AppMain,",0.7],["every",1.5],["time",1.7],["the",1.96],["button's",2.14],["level",2.54],["drops",2.7],["from",3.1],["1",3.36],["to",3.52],["0,",3.7],["you",4.4],["call",4.48],["CountPress",4.72],["with",5.34],["presses,",5.74],["and",6.6],["log",6.84],["the",7.04],["count.",7.2]],
  p4: [["Let's",0],["run",0.38],["it",0.5],["and",0.7],["press",1.14],["the",1.34],["button",1.5],["three",1.78],["times.",2.04]],
  p5: [["Count",0],["press",0.36],["runs",0.68],["on",1.08],["every",1.46],["press",1.7],["but",2.08],["the",2.58],["log",2.74],["says",2.94],["0",3.28],["every",3.8],["time.",4.16],["The",5.46],["count",5.58],["in",5.78],["app",5.96],["main",6.14],["never",6.38],["moves.",6.76]],
  p6: [["So",0],["why",0.2],["doesn't",0.38],["the",0.7],["change",0.78],["reach",1.18],["app",1.74],["main?",2.1]],
  c1: [["Think",0],["of",0.2],["a",0.32],["page",0.48],["in",0.72],["your",0.9],["notebook.",1.02],["If",1.78],["you",1.9],["give",1.98],["a",2.1],["friend",2.22],["a",2.42],["photocopy",2.6],["of",3.06],["it,",3.24],["whatever",3.72],["they",3.94],["write",4.1],["goes",4.4],["on",4.72],["the",4.88],["copy",5.02],["and",5.32],["your",5.78],["page",5.96],["stays",6.32],["the",6.66],["same.",6.84]],
  c2: [["A",0],["function",0.16],["call",0.44],["works",0.68],["the",0.98],["same",1.14],["way.",1.36],["The",1.94],["function",2.08],["gets",2.36],["a",2.66],["copy",2.9],["of",3.24],["each",3.48],["argument,",3.66],["never",4.58],["the",4.72],["variable",4.9],["itself.",5.22]],
  c3: [["To",0],["see",0.22],["where",0.44],["the",0.6],["copy",0.76],["goes,",1],["picture",1.94],["the",2.2],["chips",2.4],["RAM,",2.6],["the",3.46],["workbench",3.62],["from",4.1],["the",4.32],["chips",4.5],["and",4.64],["boards",4.88],["video,",5.14],["as",5.96],["a",6.16],["long",6.42],["row",6.64],["of",7.02],["numbered",7.34],["boxes.",7.72]],
  c4: [["Each",0],["box",0.28],["holds",0.68],["one",1.16],["byte,",1.44],["a",2.34],["small",2.52],["number",2.84],["from",3.16],["0",3.48],["to",3.86],["255,",4.1],["and",6.02],["the",6.32],["number",6.46],["on",6.64],["each",6.84],["box",7.04],["is",7.42],["its",7.86],["address.",8]],
  c5: [["A",0],["variable",0.18],["is",0.6],["a",0.88],["name",1.08],["for",1.3],["a",1.56],["few",1.64],["of",1.84],["those",2],["boxes.",2.22],["Presses",3.26],["is",3.64],["an",3.82],["int,",4],["a",4.52],["whole",4.72],["number,",5.02],["and",5.8],["an",6.08],["int",6.22],["takes",6.5],["four",6.86],["boxes.",7.22]],
  c6: [["When",0],["AppMain",0.24],["calls",0.78],["countPress,",1.2],["the",2.42],["function",2.6],["gets",2.88],["four",3.16],["new",3.52],["boxes",3.78],["of",4.12],["its",4.36],["own,",4.5],["called",5.22],["count,",5.52],["with",6.3],["a",6.44],["copy",6.56],["of",6.76],["the",6.96],["zero",7.1],["inside.",7.36]],
  c7: [["It",0],["adds",0.16],["1",0.44],["to",0.64],["its",0.82],["copy,",1],["then",1.96],["the",2.08],["function",2.22],["ends,",2.52],["its",3.38],["boxes",3.56],["are",3.86],["cleared",4.06],["away,",4.22],["and",4.98],["presses",5.1],["still",5.42],["holds",5.84],["0.",6.3]],
  a1: [["So,",0],["instead",0.52],["of",0.54],["the",0.74],["value,",0.88],["you",1.6],["tell",1.76],["the",1.98],["function",2.14],["where",2.56],["presses",2.92],["lives.",3.26],["Back",4.52],["to",4.66],["the",4.84],["notebook,",4.96],["you",5.56],["tell",5.66],["your",5.84],["friend",5.98],["where",6.24],["it",6.48],["is,",6.64],["and",7.14],["they",7.26],["write",7.4],["on",7.6],["your",7.76],["own",7.88],["page.",8.04]],
  a2: [["In",0],["C,",0.22],["an",1.1],["ampersand",1.24],["in",1.8],["front",2],["of",2.16],["a",2.28],["variable",2.42],["gives",2.8],["you",3.14],["its",3.3],["address,",3.44],["so",4.46],["ampersand",4.56],["presses",5.28],["means",5.64],["the",5.92],["address",6.14],["of",6.42],["presses.",6.66]],
  a3: [["A",0],["variable",0.2],["that",0.6],["holds",0.84],["an",1.08],["address",1.22],["is",1.52],["called",1.78],["a",2.04],["pointer.",2.22],["In",3.22],["the",3.3],["function,",3.46],["int",4.46],["star",4.68],["count",5.2],["says",5.76],["that",6.3],["count",6.48],["is",6.82],["a",7.08],["pointer",7.32],["to",7.6],["an",7.88],["int.",8.02]],
  a4: [["and",0],["in",0.18],["front",0.36],["of",0.52],["a",0.7],["pointer",0.9],["the",1.2],["star",1.7],["means",2.06],["the",2.4],["box",2.66],["it",2.92],["points",3.1],["at,",3.4],["so",4.44],["star",4.54],["count",5.06],["equals",5.42],["star",6.2],["count",6.72],["plus",7],["one,",7.26],["reads",7.98],["presses,",8.3],["adds",9.36],["one,",9.6],["and",10.48],["writes",10.6],["it",10.82],["back.",11]],
  a5: [["The",0],["changes",0.18],["are",0.52],["small,",0.72],["a",1.58],["star",1.78],["in",2],["the",2.2],["function",2.34],["and",2.7],["an",3.34],["ampersand",3.5],["in",4.1],["the",4.24],["call.",4.38],["Let's",5.48],["run",5.64],["it",5.78],["again.",5.9]],
  a6: [["This",0],["time,",0.26],["the",1],["log",1.08],["counts",1.26],["1,",1.68],["2,",2.84],["3,",3.3],["because",3.86],["the",4.32],["function",4.56],["changed",4.88],["the",5.42],["real",5.68],["presses.",5.86]],
  a7: [["That's",0],["a",0.34],["pointer.",0.42],["It",0.98],["tells",1],["a",1.3],["call",1.44],["where",1.74],["to",2.18],["find",2.32],["something",2.62],["in",3],["memory.",3.18]],
  s1: [["Now,",0],["ESP",0.76],["-IDF",1.12],["calls",1.78],["often",2.1],["need",2.46],["a",2.66],["whole",2.86],["group",3.06],["of",3.34],["values.",3.5],["The",4.42],["button,",4.54],["for",4.78],["example,",4.98],["took",5.64],["three",5.76],["calls",6.06],["to",6.34],["set",6.52],["up,",6.68],["its",7.28],["pin,",7.52],["that",8.5],["it",8.62],["listens,",8.76],["and",9.72],["that",9.8],["it",9.92],["has",10.04],["a",10.2],["pull",10.34],["-up.",10.48]],
  s2: [["Think",0],["of",0.24],["a",0.42],["form",0.54],["like",0.86],["a",1.52],["parcel",1.72],["label.",2.02],["It",2.84],["has",2.86],["a",3.06],["named",3.32],["box",3.62],["for",3.94],["each",4.2],["answer,",4.4],["a",5.42],["name,",5.48],["a",6.16],["street,",6.24],["a",6.86],["town,",6.98],["and",7.46],["you",7.92],["fill",8.08],["in",8.4],["each",8.64],["box",8.92],["by",9.26],["its",9.52],["name.",9.7]],
  s3: [["C",0],["has",0.28],["the",0.5],["same",0.66],["thing",0.9],["called",1.2],["a",1.44],["struct.",1.58],["A",2.44],["struct",2.56],["keeps",2.94],["a",3.46],["group",3.64],["of",3.82],["settings",4.08],["together",4.4],["under",4.86],["one",5.34],["name",5.58],["and",5.92],["each",6.44],["setting",6.68],["in",7.04],["it",7.2],["is",7.36],["called",7.7],["a",7.9],["field.",8.08]],
  s4: [["In",0],["ESP",0.22],["-IDF,",0.58],["the",1.8],["struct",1.9],["for",2.14],["setting",2.34],["up",2.6],["pins",2.78],["is",3.08],["called",3.34],["GPIO",3.54],["-CONFIG",4.32],["-T.",5.1],["Its",6.02],["header,",6.36],["GPIO",7.2],[".H,",7.62],["the",8.86],["file",9.04],["you",9.36],["include",9.52],["to",9.9],["use",10.12],["it,",10.32],["lists",10.88],["its",11.16],["fields.",11.44]],
  s4b: [["There",0],["are",0.18],["five,",0.32],["the",1.04],["pins,",1.32],["the",1.98],["mode,",2.08],["the",2.88],["pull",2.92],["-up,",3.16],["the",3.86],["pull",3.96],["-down",4.18],["and",4.48],["the",4.96],["interrupt",5.1],["type,",5.42],["which",5.92],["this",6.32],["program",6.54],["doesn't",6.9],["use.",7.38]],
  s5: [["You",0],["fill",0.16],["it",0.42],["in",0.54],["like",0.78],["the",1.06],["form",1.24],["by",1.52],["name.",1.84],["Each",2.78],["line",2.96],["is",3.28],["a",3.54],["dot,",3.72],["the",4.28],["field's",4.4],["name,",4.84],["an",5.78],["equal",5.94],["sign,",6.2],["and",6.88],["the",7.04],["value.",7.16]],
  s6: [["The",0],["first",0.2],["value",0.48],["looks",0.78],["odd,",1.04],["but",1.68],["it",1.88],["just",2.02],["means",2.2],["pin",2.52],["18.",2.9],["The",3.96],["field",4.14],["has",4.34],["one",4.54],["switch",4.82],["for",5.12],["each",5.4],["pin,",5.56],["and",6.24],["this",6.34],["turns",6.46],["on",6.74],["switch",7.06],["18",7.32],["and",7.76],["no",8.14],["other.",8.3]],
  s7: [["Any",0],["field",0.32],["you",0.6],["leave",0.8],["out",0.98],["is",1.24],["set",1.52],["to",1.72],["zero.",1.92],["Here,",2.74],["zero",3.52],["turns",3.7],["the",4.06],["pulldown",4.24],["off,",4.64],["and",5.3],["the",5.54],["interrupt",5.66],["off,",5.96],["which",6.56],["is",6.8],["just",6.94],["what",7.2],["the",7.36],["button",7.5],["needs.",7.72]],
  s8: [["but",0],["leave",0.28],["out",0.48],["the",0.7],["mode",0.84],["and",1.12],["that's",1.54],["zero",1.88],["two.",2.04],["The",3.16],["pen",3.32],["is",3.46],["switched",3.64],["off",3.86],["and",4.16],["reads",4.64],["zero",4.98],["like",5.68],["the",6.18],["missing",6.34],["GPIO",6.64],["set",7.38],["direction",7.88],["call",8.32],["in",8.7],["the",9.16],["GPIO",9.3],["input",9.7],["video.",10.16]],
  g1: [["Then",0],["you",0.22],["hand",0.36],["the",0.62],["whole",0.82],["struct",1.02],["to",1.36],["GPIO",1.74],["config",2.38],["with",3],["an",3.64],["ampersand",3.86],["in",4.44],["front.",4.58],["So",5.68],["GPIO",5.76],["config",6.32],["gets",6.86],["the",7.12],["address",7.36],["of",7.72],["iocont.",8.12],["It",9.2],["doesn't",9.34],["get",9.64],["a",9.76],["copy.",9.94]],
  g2: [["That",0],["one",0.24],["call",0.5],["does",0.8],["the",1.1],["job",1.32],["of",1.62],["the",2.06],["three",2.22],["calls",2.42],["from",2.74],["the",3],["GPIO",3.18],["input",3.82],["video",4.46],["and",4.92],["its",5.44],["result",5.62],["goes",5.96],["to",6.32],["ESPErrorChick",6.64],["as",8.3],["before.",8.78]],
  g3: [["Look",0],["at",0.2],["how",0.36],["GPIO",0.64],[".h",1.2],["declares",2.16],["it.",2.6],["The",3.22],["argument",3.42],["is",3.72],["a",3.92],["pointer",4.12],["to",4.36],["a",4.68],["GPIO",4.88],["config",5.6],["T,",6.22],["and",7.28],["the",7.38],["word",7.48],["const",7.62],["in",8.06],["front",8.3],["means",8.48],["GPIO",8.86],["config",9.62],["only",10.34],["reads",10.76],["your",11.08],["settings.",11.34],["It",12.14],["never",12.26],["changes",12.44],["them.",12.84]],
  g4: [["And",0],["an",0.22],["address",0.36],["is",0.62],["small.",0.84],["On",1.54],["the",1.7],["ESP32,",1.84],["it's",3.5],["just",3.58],["4",3.78],["bytes,",4.1],["while",4.9],["IOCOMF",5.06],["is",6.04],["24.",6.1],["That's",7.2],["how",7.56],["setup",7.74],["calls",8.02],["in",8.4],["ESP",8.62],["-IDF",9.16],["take",9.98],["their",10.3],["settings,",10.48],["as",11.2],["struct,",11.36],["passed",12.12],["by",12.32],["its",12.58],["address.",12.74]],
  o1: [["A",0],["pointer",0.18],["also",0.48],["lets",0.92],["a",1.18],["call",1.36],["hand",1.58],["back",1.86],["more",2.1],["than",2.46],["one",2.64],["value.",2.84],["In",3.68],["the",3.76],["Installing",3.88],["Pi",4.36],["video,",4.58],["the",5.32],["code",5.36],["Pi",5.64],["wrote",6.02],["used",6.36],["ESP",6.92],["chip",7.54],["info",7.88],["to",8.24],["ask",8.74],["the",9],["chip",9.18],["about",9.38],["itself.",9.64]],
  o2: [["You",0],["make",0.16],["an",0.34],["ESP",0.56],["chip",1.22],["info",1.66],["T",2.1],["called",2.46],["info",2.8],["and",3.22],["pass",3.84],["its",4.14],["address.",4.36],["The",5.46],["call",5.58],["fills",5.8],["in",6.1],["all",6.32],["four",6.6],["fields,",6.88],["the",7.56],["model,",7.64],["the",8.16],["features,",8.26],["the",8.78],["revision,",8.86],["and",9.58],["the",9.78],["number",9.92],["of",10.1],["cores.",10.28]],
  o3: [["Then",0],["you",0.22],["read",0.36],["one",0.58],["field",0.8],["with",1.18],["a",1.5],["dot",1.76],["info",2],[".cores.",2.6],["Run",3.92],["it,",4.04],["and",4.56],["the",4.68],["log",4.8],["says",4.96],["this",5.28],["chip",5.74],["has",6.04],["two",6.28],["cores.",6.52]],
  o4: [["Forget",0],["the",0.24],["ampersand,",0.44],["and",1.08],["the",1.3],["build",1.4],["stops",1.54],["with",1.86],["an",2.06],["error.",2.2],["Incompatible",2.98],["type",3.44],["for",3.78],["argument",4.12],["1.",4.42],["The",5.46],["call",5.56],["wanted",5.8],["an",6.1],["address,",6.32],["and",7.04],["you",7.08],["gave",7.2],["it",7.38],["the",7.52],["whole",7.64],["struct.",7.84]],
  r1: [["Now",0],["let's",0.18],["move",0.46],["that",0.62],["log",0.82],["line",1.02],["into",1.22],["a",1.48],["function",1.66],["of",1.94],["your",2.1],["own,",2.24],["called",2.8],["log",3.06],["chip.",3.48],["It",4.32],["takes",4.46],["a",4.66],["pointer",4.86],["to",5.08],["the",5.3],["struct,",5.44],["so",6.2],["you",6.4],["call",6.54],["it",6.78],["with",6.96],["the",7.22],["address",7.52],["of",7.9],["info.",8.26]],
  r2: [["Inside",0],["log",0.46],["chip,",0.76],["chip",1.32],["is",1.44],["a",1.72],["pointer,",1.92],["not",2.46],["the",2.62],["struct,",2.84],["so",3.74],["you",3.9],["reach",4.06],["a",4.32],["field",4.52],["with",4.8],["an",5.04],["arrow,",5.24],["which",5.9],["you",6.02],["type",6.14],["as",6.38],["a",6.52],["minus",6.72],["sign",6.9],["and",7.28],["a",7.48],["greater",7.6],["than",7.8],["sign.",8.06],["Chip",9.12],["arrow",9.28],["cores",9.6],["reads",10.06],["the",10.84],["field",11.02],["called",11.44],["cores.",11.9]],
  r3: [["The",0],["arrow",0.18],["follows",0.44],["the",0.76],["pointer",1.04],["to",1.36],["the",1.76],["struct",1.9],["and",2.22],["then",2.68],["takes",2.82],["the",3.1],["field.",3.3]],
  r4: [["And",0],["the",0.22],["const",0.38],["means",0.62],["the",0.88],["same",1.1],["as",1.38],["it",1.58],["did",1.74],["for",1.9],["GPIO",2.1],["config.",2.84],["Log",4.46],["chip",4.62],["only",4.9],["reads",5.28],["the",5.68],["chip",5.88],["info.",6.1],["If",6.98],["it",7.12],["tried",7.24],["to",7.44],["change",7.64],["a",7.9],["field,",8.12],["the",8.8],["build",8.9],["would",9.14],["stop",9.32],["with",9.6],["an",9.82],["error.",9.98]],
  t1: [["There's",0],["one",0.32],["more",0.46],["pointer",0.72],["in",1.04],["the",1.18],["program,",1.32],["at",2.14],["the",2.22],["very",2.34],["top,",2.52],["the",3.24],["tagline,",3.32],["which",4.2],["you",4.4],["met",4.56],["in",4.76],["the",5.02],["logging",5.16],["video.",5.4]],
  t2: [["Text",0],["in",0.36],["C",0.58],["is",0.92],["a",1.22],["row",1.38],["of",1.52],["characters,",1.74],["one",2.54],["per",2.66],["box,",2.84],["with",3.5],["a",3.74],["zero",3.9],["at",4.16],["the",4.34],["end",4.46],["to",4.7],["mark",4.86],["where",5.04],["it",5.2],["stops.",5.34],["So",6.72],["button",6.9],["takes",7.32],["seven",8.12],["boxes.",8.44]],
  t3: [["A",0],["char",0.16],["holds",0.5],["one",1.02],["character,",1.32],["so",2.48],["tag,",2.54],["a",3.42],["const",3.64],["char",3.96],["star,",4.44],["is",5.18],["a",5.52],["pointer",5.72],["to",5.92],["the",6.1],["first",6.24],["one,",6.48],["the",7.04],["b.",7.08],["The",7.78],["const",8.02],["means",8.32],["the",8.6],["text",8.86],["is",9.16],["only",9.36],["read.",9.8]],
  t4: [["When",0],["you",0.2],["hand",0.44],["tag",0.74],["to",1.08],["ESP",1.36],["log",1.86],["I,",2.28],["it",2.98],["follows",3.2],["the",3.5],["pointer",3.72],["and",4.06],["prints",4.3],["characters",4.58],["until",5.1],["it",5.42],["reaches",5.58],["the",5.86],["zero.",6.08]],
  n1: [["A",0],["pointer",0.16],["has",0.46],["to",0.7],["point",0.92],["at",1.18],["a",1.42],["real",1.6],["variable",1.78],["before",2.26],["you",2.66],["follow",2.88],["it.",3.08],["A",3.7],["pointer",3.88],["set",4.1],["to",4.32],["null,",4.6],["which",5.08],["is",5.2],["zero,",5.4],["points",6.22],["at",6.36],["nothing.",6.56],["It's",7.42],["how",7.6],["C",7.72],["says,",7.96],["no",8.74],["box",8.86],["yet.",9.16]],
  n2: [["Follow",0],["it",0.3],["anyway",0.52],["and",0.8],["the",1.14],["chip",1.3],["stops.",1.44],["The",2.48],["monitor",2.6],["prints",2.9],["a",3.24],["Guru",3.52],["Meditation",3.8],["error,",4.38],["which",5.4],["is",5.56],["the",5.68],["chip's",5.82],["name",6.22],["for",6.44],["a",6.9],["crash.",7.04]],
  n2b: [["Load",0],["Prohibited",0.32],["says",0.98],["the",1.46],["program",1.7],["tried",2.06],["to",2.38],["read",2.62],["where",2.8],["there",3.22],["is",3.38],["nothing",3.52],["to",3.86],["read.",4.16],["Then",4.86],["the",5.14],["board",5.44],["restarts.",5.66]],
  n3: [["You",0],["will",0.2],["meet",0.34],["this",0.5],["one.",0.74],["When",1.64],["you",1.76],["see",1.9],["that",2.1],["line,",2.3],["look",3.1],["for",3.2],["a",3.4],["pointer",3.64],["that",3.86],["points",4.08],["at",4.42],["nothing,",4.62],["and",5.5],["point",5.6],["it",5.86],["at",6],["a",6.12],["real",6.3],["variable",6.48],["first,",6.96],["like",7.76],["ampersand",8.04],["presses.",8.62]],
  n4: [["A",0],["pointer",0.16],["that",0.48],["you",0.68],["forget",0.82],["to",1.06],["set",1.28],["is",1.52],["just",2.16],["as",2.48],["wrong,",2.64],["but",2.92],["in",3.42],["a",3.52],["case",3.68],["like",3.86],["this",4.08],["one,",4.28],["the",4.8],["build",4.92],["catches",5.12],["it",5.5],["first.",5.66],["COUNT",6.56],["is",6.74],["used",6.9],["uninitialized.",7.16]],
  x1: [["So,",0],["an",0.82],["ampersand",0.96],["gives",1.52],["you",1.76],["an",1.92],["address,",2.06],["a",2.84],["star",2.98],["follows",3.28],["it,",3.62],["a",4.36],["struct",4.52],["keeps",4.86],["settings",5.18],["together,",5.54],["and",6.34],["an",6.52],["arrow",6.68],["reaches",6.96],["a",7.38],["field",7.64],["through",7.88],["a",8.16],["pointer.",8.4],["That's",9.44],["pointers",9.72],["and",10.06],["structs.",10.54]],
  x2: [["Next",0],["up,",0.24],["C",0.96],["primer,",1.08],["callbacks.",1.96]],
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
  throw new Error(`cue: no "${word}" #${n} in VO line ${id}: ${ws.map((x) => x[0]).join(' ')}`);
}
/** end of a line (its last word + 0.4 s) */
export function end(id: string): number {
  const ws = VO_WORDS[id];
  if (!ws || !ws.length) return at(id);
  return +(at(id) + ws[ws.length - 1][1] + 0.4).toFixed(2);
}

// ── scenes ─────────────────────────────────────────────────────────────────

export const TAIL: Record<string, number> = { problem: 2.0, copy: 2.0, pointer: 2.4, struct: 2.0, config: 2.0, chipinfo: 2.4, arrow: 2.0, text: 2.0, nulltrap: 2.4, payoff: 5.4 };
const dur = (id: string, fallback: number) => SCENE_DUR[id] ?? fallback;
export const SCENES: { id: SceneId; dur: number }[] = (
  [
    ['problem', 40],
    ['copy', 50],
    ['pointer', 60],
    ['struct', 70],
    ['config', 45],
    ['chipinfo', 45],
    ['arrow', 35],
    ['text', 35],
    ['nulltrap', 40],
    ['payoff', 15],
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
export const CPS_FRAMES = Math.round(SECONDS * FPS);

// ── shared numbers (FACTS.md, lab/logs) ────────────────────────────────────

export const BUTTON_PIN = 18;
/** lab v9 (variant 2's program + a printf): &presses = 0x3ffb4810 — on the main task's stack */
export const ADDR_PRESSES = 0x3ffb4810;
/** sizes on the ESP32 (lab v8) */
export const SIZE_INT = 4;
export const SIZE_PTR = 4;
export const SIZE_GPIO_CONFIG = 24;
export const SIZE_CHIP_INFO = 12;
/** lab v9: TAG = 0x3f4035e0 (in flash, lab v8: esp_ptr_in_drom = 1) */
export const ADDR_TAG = 0x3f4035e0;
export const hex = (n: number) => `0x${n.toString(16).padStart(8, '0')}`;

// the programs as shown (lab/main/main.c, variants 1, 2, 0)

export const TAG_LINE = 'static const char *TAG = "button";';

/** the first try (lab variant 1); line 10 is a comment standing for the button set-up */
export const CODE_TRY = [
  TAG_LINE,
  '',
  'void count_press(int count)',
  '{',
  '    count = count + 1;',
  '}',
  '',
  'void app_main(void)',
  '{',
  '    // set up the button, as in GPIO input',
  '    int last = 1, presses = 0;',
  '    while (1) {',
  '        int level = gpio_get_level(BUTTON);',
  '        if (last == 1 && level == 0) {',
  '            count_press(presses);',
  '            ESP_LOGI(TAG, "presses: %d", presses);',
  '        }',
  '        last = level;',
  '        vTaskDelay(pdMS_TO_TICKS(10));',
  '    }',
  '}',
];
/** the fix (lab variant 2): the same lines with three changes */
export const CODE_FIX = CODE_TRY.map((l, i) =>
  i === 2 ? 'void count_press(int *count)' : i === 4 ? '    *count = *count + 1;' : i === 14 ? '            count_press(&presses);' : l,
);
export const LINE = { tag: 0, fn: 2, add: 4, presses: 10, level: 12, call: 14, log: 15 };
/** before the function exists: the counting is inline, as in GPIO input (presses++) */
export const CODE_INLINE = CODE_TRY.map((l, i) => (i === LINE.call ? '            presses++;' : l));
export const FN_LINES = [2, 3, 4, 5, 6];

// real log lines (lab/logs/v1.log, v2.log): the three simulated presses
export const LOG_TRY = ['I (2684) button: presses: 0', 'I (3684) button: presses: 0', 'I (4684) button: presses: 0'];
export const LOG_FIX = ['I (2610) button: presses: 1', 'I (3610) button: presses: 2', 'I (4610) button: presses: 3'];

// ── 1. the problem ─────────────────────────────────────────────────────────

export const PROBLEM = {
  want: at('p1'),
  count: w('p1', 'count'),
  fn: w('p1', 'function'),
  short: w('p1', 'short'),
  /** the first try: the function appears */
  tryFn: w('p2', 'first'),
  takes: w('p2', 'takes'),
  adds: w('p2', 'adds'),
  /** app_main's loop */
  loop: at('p3'),
  drops: w('p3', 'drops'),
  call: w('p3', 'call'),
  log: w('p3', 'log'),
  /** the run: three simulated presses, the log lines appear with them */
  run: w('p4', 'run'),
  presses: [0, 1, 2].map((k) => +(w('p4', 'three') + 0.9 + 1.0 * k).toFixed(2)),
  runs: w('p5', 'runs'),
  zero: w('p5', 'zero'),
  never: w('p5', 'never'),
  question: at('p6'),
  captions: [
    { at: at('p1'), text: 'the press counter from GPIO input · the counting moved into a function of its own' },
    { at: at('p2'), text: 'function = a named block of code · argument = a value you hand to it' },
    { at: at('p3'), text: 'level drops 1 → 0 = a press → count_press(presses) → log the count' },
    { at: at('p4'), text: 'three presses (simulated in QEMU)' },
    { at: at('p5'), text: '✓ count_press runs on every press · ✗ presses stays 0' },
  ] as Caption[],
};

// ── 2. why: a call gets copies ─────────────────────────────────────────────

export const COPY = {
  views: { notebook: at('c1'), memory: at('c3'), copy: at('c6') },
  notebook: {
    page: w('c1', 'page'),
    copy: w('c1', 'photocopy'),
    write: w('c1', 'write'),
    same: w('c1', 'same'),
    call: w('c2', 'call'),
    gets: w('c2', 'copy'),
    never: w('c2', 'never'),
  },
  memory: {
    ram: w('c3', 'RAM'),
    boxes: w('c3', 'boxes'),
    byte: w('c4', 'byte'),
    range: w('c4', 'small'),
    address: w('c4', 'address'),
    variable: w('c5', 'variable'),
    int: w('c5', 'int'),
    four: w('c5', 'four'),
  },
  copy: {
    calls: w('c6', 'calls'),
    boxes: w('c6', 'boxes'),
    zero: w('c6', 'copy'),
    adds: w('c7', 'adds'),
    ends: w('c7', 'ends'),
    cleared: w('c7', 'cleared'),
    still: w('c7', 'still'),
  },
  captions: [
    { at: at('c1'), text: 'a photocopy: what your friend writes stays on the copy' },
    { at: at('c2'), text: 'a function gets a copy of each argument, never the variable itself' },
    { at: at('c3'), text: 'RAM = the chip\'s working memory: a long row of numbered boxes' },
    { at: at('c4'), text: '1 box = 1 byte (a number 0…255) · the box\'s number = its address (printed in hex: 0x…)' },
    { at: at('c5'), text: 'variable = a name for a few boxes · an int (a whole number) takes 4' },
    { at: at('c6'), text: 'the call → count gets 4 boxes of its own, with a copy of 0' },
    { at: at('c7'), text: 'count becomes 1 → the function ends → its boxes are cleared · presses is still 0' },
  ] as Caption[],
};

// ── 3. the answer: pass the address ────────────────────────────────────────

export const POINTER = {
  views: { notebook: at('a1'), amp: at('a2'), ptr: at('a3'), star: at('a4'), run: at('a5') },
  notebook: {
    where: w('a1', 'where'),
    tell: w('a1', 'tell', 1),
    own: w('a1', 'own'),
  },
  amp: {
    ampersand: w('a2', 'ampersand'),
    address: w('a2', 'address'),
    means: w('a2', 'means'),
  },
  ptr: {
    holds: w('a3', 'holds'),
    pointer: w('a3', 'pointer'),
    star: w('a3', 'star'),
    toInt: w('a3', 'pointer', 1),
  },
  star: {
    box: w('a4', 'box'),
    line: w('a4', 'So'),
    reads: w('a4', 'reads'),
    adds: w('a4', 'adds'),
    writes: w('a4', 'writes'),
  },
  run: {
    /** the code mutates: the star in the argument, the stars in the body, the & in the call */
    star1: w('a5', 'star'),
    amp: w('a5', 'ampersand'),
    again: w('a5', 'again'),
    presses: [0, 1, 2].map((k) => +(w('a5', 'again') + 1.0 + 0.85 * k).toFixed(2)),
    counts: w('a6', 'counts'),
    real: w('a6', 'real'),
    name: w('a7', 'pointer'),
    memory: w('a7', 'memory'),
  },
  captions: [
    { at: at('a1'), text: 'tell your friend where the notebook is → they write on your own page' },
    { at: at('a2'), text: '& in front of a variable = its address · &presses = "the address of presses"' },
    { at: at('a3'), text: 'pointer = a variable that holds an address · int *count = a pointer to an int' },
    { at: at('a4'), text: '*count = the box count points at → read presses, add 1, write it back' },
    { at: at('a5'), text: 'three small changes: int *count · *count = *count + 1 · count_press(&presses)' },
    { at: at('a6'), text: '✓ 1, 2, 3: the function changed the real presses' },
    { at: at('a7'), text: 'a pointer tells a call where to find something in memory' },
  ] as Caption[],
};

// ── 4. struct: settings kept together ──────────────────────────────────────

export const CODE_THREE = ['gpio_reset_pin(BUTTON);', 'gpio_set_direction(BUTTON, GPIO_MODE_INPUT);', 'gpio_set_pull_mode(BUTTON, GPIO_PULLUP_ONLY);'];
export const CODE_CONF = [
  'gpio_config_t io_conf = {',
  '    .pin_bit_mask = 1ULL << BUTTON,',
  '    .mode = GPIO_MODE_INPUT,',
  '    .pull_up_en = GPIO_PULLUP_ENABLE,',
  '};',
  'ESP_ERROR_CHECK(gpio_config(&io_conf));',
];
/** driver/gpio.h (v6.0.2 l.35–44; the hysteresis field only exists on chips that have it, not the ESP32) */
export const CODE_TYPEDEF = [
  'typedef struct {',
  '    uint64_t pin_bit_mask;',
  '    gpio_mode_t mode;',
  '    gpio_pullup_t pull_up_en;',
  '    gpio_pulldown_t pull_down_en;',
  '    gpio_int_type_t intr_type;',
  '} gpio_config_t;',
];

export const STRUCT = {
  views: { three: at('s1'), form: at('s2'), typedef: at('s4'), fill: at('s5'), mask: at('s6'), zero: at('s7'), trap: at('s8') },
  three: {
    group: w('s1', 'group'),
    pin: w('s1', 'pin'),
    listens: w('s1', 'listens'),
    pull: w('s1', 'pull'),
  },
  form: {
    label: w('s2', 'label'),
    named: w('s2', 'named'),
    fields: [w('s2', 'name', 1), w('s2', 'street'), w('s2', 'town')],
    fill: w('s2', 'fill'),
    struct: w('s3', 'struct'),
    together: w('s3', 'together'),
    field: w('s3', 'field'),
  },
  typedef: {
    name: w('s4', 'called'),
    header: w('s4', 'header'),
    lists: w('s4', 'lists'),
    five: w('s4b', 'five'),
    rows: [w('s4b', 'pins'), w('s4b', 'mode'), w('s4b', 'pull', 0), w('s4b', 'pull', 1), w('s4b', 'interrupt')],
    unused: w('s4b', "doesn't"),
  },
  fill: {
    byName: w('s5', 'name'),
    dot: w('s5', 'dot'),
    value: w('s5', 'value'),
  },
  mask: {
    odd: w('s6', 'odd'),
    eighteen: w('s6', 'means'),
    switch: w('s6', 'switch'),
    on: w('s6', 'turns'),
    other: w('s6', 'other'),
  },
  zero: {
    out: w('s7', 'leave'),
    zero: w('s7', 'zero'),
    pulldown: w('s7', 'pull'),
    intr: w('s7', 'interrupt'),
    needs: w('s7', 'needs'),
  },
  trap: {
    mode: w('s8', 'mode'),
    off: w('s8', 'switched'),
    reads: w('s8', 'reads'),
    missing: w('s8', 'missing'),
  },
  captions: [
    { at: at('s1'), text: 'the button\'s set-up from GPIO input: three calls · pin 18 · listens · pull-up' },
    { at: at('s2'), text: 'a form: a named box for each answer, filled in by name' },
    { at: at('s3'), text: 'struct = settings kept together under one name · field = one named setting in it' },
    { at: at('s4'), text: 'gpio_config_t: ESP-IDF\'s struct for setting up pins, in driver/gpio.h' },
    { at: at('s4b'), text: 'five fields · intr_type (interrupt type) is not used here' },
    { at: at('s5'), text: 'filled in by name: .field = value,' },
    { at: at('s6'), text: '1ULL << BUTTON = "pin 18 and no other": one switch per pin, switch 18 on' },
    { at: at('s7'), text: 'a field you leave out = 0 → pull_down_en 0 = off · intr_type 0 = off' },
    { at: at('s8'), text: 'leave out .mode → 0 = GPIO_MODE_DISABLE → the pin reads 0, like a missing gpio_set_direction' },
  ] as Caption[],
};

// ── 5. gpio_config(&io_conf) ───────────────────────────────────────────────

export const CONFIG = {
  code: 'ESP_ERROR_CHECK(gpio_config(&io_conf));',
  run: w('g1', 'hand'),
  args: [{ token: '&io_conf', at: w('g1', 'ampersand'), title: 'argument', value: '&io_conf', sub: 'the address of your settings' }],
  views: { address: w('g1', 'ampersand', 0, 0.6), three: at('g2'), decl: at('g3'), size: at('g4') },
  address: {
    gets: w('g1', 'gets'),
    copy: w('g1', 'copy'),
  },
  three: {
    job: w('g2', 'job'),
    three: w('g2', 'three'),
    check: w('g2', 'result'),
  },
  decl: {
    declares: w('g3', 'declares'),
    pointer: w('g3', 'pointer'),
    const: w('g3', 'const'),
    reads: w('g3', 'reads'),
    never: w('g3', 'never'),
  },
  size: {
    four: w('g4', 'four'),
    twentyFour: w('g4', 'while'),
    way: w('g4', 'struct'),
  },
  captions: [
    { at: at('g1'), text: '&io_conf → gpio_config gets the address of io_conf, not a copy' },
    { at: at('g2'), text: 'one call does the job of three · it returns an esp_err_t → ESP_ERROR_CHECK' },
    { at: at('g3'), text: 'const gpio_config_t * → gpio_config only reads your settings, never changes them' },
    { at: at('g4'), text: 'an address: 4 bytes · io_conf: 24 bytes · setup calls in ESP-IDF take a struct by its address' },
  ] as Caption[],
};

// ── 6. esp_chip_info(&info) ────────────────────────────────────────────────

/** lab v3 / v0: the chip-info log line; lab v8: the four fields as QEMU fills them in */
export const LOG_CORES = 'I (1573) button: this chip has 2 cores';
export const CHIP_FIELDS: [string, string, string][] = [
  ['model', '1', 'CHIP_ESP32'],
  ['features', '0x32', 'Wi-Fi · Bluetooth'],
  ['revision', '0', 'QEMU\'s; a board has its own'],
  ['cores', '2', 'two cores'],
];
/** lab v4: the build error when the & is left out */
export const ERR_AMP = [
  "error: incompatible type for argument 1 of 'esp_chip_info'",
  '    esp_chip_info(info);',
  '                  ^~~~',
  "note: expected 'esp_chip_info_t *' but argument is of type 'esp_chip_info_t'",
];
export const CODE_CHIP = ['esp_chip_info_t info;', 'esp_chip_info(&info);', 'ESP_LOGI(TAG, "this chip has %d cores", info.cores);'];

export const CHIPINFO = {
  code: 'esp_chip_info(&info);',
  run: w('o2', 'pass'),
  args: [{ token: '&info', at: w('o2', 'address'), title: 'argument', value: '&info', sub: 'where to write the answers' }],
  views: { recall: at('o1'), fill: at('o2'), dot: at('o3'), forget: at('o4') },
  recall: {
    more: w('o1', 'more'),
    pi: w('o1', 'video'),
    asked: w('o1', 'ask'),
  },
  fill: {
    make: w('o2', 'make'),
    fills: w('o2', 'fills'),
    fields: [w('o2', 'model'), w('o2', 'features'), w('o2', 'revision'), w('o2', 'cores')],
  },
  dot: {
    dot: w('o3', 'dot'),
    run: w('o3', 'Run'),
    two: w('o3', 'two'),
  },
  forget: {
    forget: w('o4', 'Forget'),
    error: w('o4', 'error'),
    wanted: w('o4', 'wanted'),
    whole: w('o4', 'whole'),
  },
  captions: [
    { at: at('o1'), text: 'a pointer lets a call hand back more than one value · esp_chip_info, from Installing Pi' },
    { at: at('o2'), text: 'esp_chip_info(&info) fills in all four fields of info' },
    { at: at('o3'), text: 'read a field with a dot: info.cores' },
    { at: at('o4'), text: 'forget the & → the build stops: the call wants an address, not the struct' },
  ] as Caption[],
};

// ── 7. -> : a pointer to a struct ──────────────────────────────────────────

export const CODE_ARROW = [
  'void log_chip(const esp_chip_info_t *chip)',
  '{',
  '    ESP_LOGI(TAG, "this chip has %d cores", chip->cores);',
  '}',
  '',
  '// in app_main',
  'esp_chip_info_t info;',
  'esp_chip_info(&info);',
  'log_chip(&info);',
];
/** lab v7: the build error when log_chip writes through the const pointer */
export const ERR_CONST = ["error: assignment of member 'cores' in read-only object", '    chip->cores = 4;', '                ^'];

export const ARROW = {
  views: { call: at('r1'), arrow: at('r2'), follow: at('r3'), const: at('r4') },
  call: {
    own: w('r1', 'own'),
    takes: w('r1', 'takes'),
    address: w('r1', 'address'),
  },
  arrow: {
    pointer: w('r2', 'pointer'),
    reach: w('r2', 'reach'),
    minus: w('r2', 'minus'),
    cores: w('r2', 'cores'),
  },
  follow: {
    follows: w('r3', 'follows'),
    field: w('r3', 'field'),
  },
  const: {
    const: w('r4', 'const'),
    reads: w('r4', 'reads'),
    change: w('r4', 'change'),
    stop: w('r4', 'stop'),
  },
  captions: [
    { at: at('r1'), text: 'log_chip takes a pointer to the struct → call it with &info' },
    { at: at('r2'), text: 'chip is a pointer → reach a field with an arrow: chip->cores' },
    { at: at('r3'), text: '-> = follow the pointer to the struct, then take the field' },
    { at: at('r4'), text: 'const → log_chip only reads it · writing a field stops the build' },
  ] as Caption[],
};

// ── 8. text: const char * ──────────────────────────────────────────────────

export const TEXT = {
  views: { line: at('t1'), boxes: at('t2'), ptr: at('t3'), log: at('t4') },
  line: { top: w('t1', 'top'), tag: w('t1', 'TAG') },
  boxes: {
    row: w('t2', 'row'),
    zero: w('t2', 'zero'),
    seven: w('t2', 'seven'),
  },
  ptr: {
    char: w('t3', 'holds'),
    first: w('t3', 'first'),
    b: w('t3', 'first', 0, 0.9),
    const: w('t3', 'const', 1),
  },
  log: {
    hand: w('t4', 'hand'),
    follows: w('t4', 'follows'),
    prints: w('t4', 'prints'),
    zero: w('t4', 'zero'),
  },
  captions: [
    { at: at('t1'), text: 'one more pointer: the TAG line from the logging video' },
    { at: at('t2'), text: 'text (a string) = characters in a row, one per box, ended by a 0 → "button" takes 7 boxes' },
    { at: at('t3'), text: 'char = one character · const char *TAG = a pointer to the first one, only read' },
    { at: at('t4'), text: 'ESP_LOGI follows TAG and prints characters until the 0' },
  ] as Caption[],
};

// ── 9. the trap: NULL ──────────────────────────────────────────────────────

export const CODE_NULL = ['void count_press(int *count)', '{', '    *count = *count + 1;', '}', '', 'void app_main(void)', '{', '    int *count = NULL;', '    count_press(count);', '}'];
/** lab v6: the build error for a pointer that is never set (int *count;) */
export const ERR_UNINIT = ["error: 'count' is used uninitialized [-Werror=uninitialized]", '    count_press(count);', "note: 'count' was declared here", '    int *count;'];
/** lab v5: the panic (first line, then the reboot) */
export const LOG_PANIC = [
  "Guru Meditation Error: Core  0 panic'ed (LoadProhibited). Exception was unhandled.",
  'Rebooting...',
];

export const NULLTRAP = {
  views: { nothing: at('n1'), crash: at('n2'), fix: at('n3'), unset: at('n4') },
  nothing: {
    real: w('n1', 'real'),
    null: w('n1', 'NULL'),
    nothing: w('n1', 'nothing'),
    yet: w('n1', 'yet'),
  },
  crash: {
    follow: w('n2', 'Follow'),
    stops: w('n2', 'stops'),
    guru: w('n2', 'Guru'),
    crash: w('n2', 'crash'),
    load: w('n2b', 'Load'),
    nothing: w('n2b', 'nothing'),
    restarts: w('n2b', 'restarts'),
  },
  fix: {
    meet: w('n3', 'meet'),
    look: w('n3', 'look'),
    point: w('n3', 'point', 1),
    presses: w('n3', 'presses'),
  },
  unset: {
    never: w('n4', 'forget'),
    catches: w('n4', 'catches'),
    error: w('n4', 'uninitialized'),
  },
  captions: [
    { at: at('n1'), text: 'NULL = 0 = points at nothing: "no box yet"' },
    { at: at('n2'), text: 'follow it → Guru Meditation Error = the chip\'s name for a crash' },
    { at: at('n2b'), text: 'LoadProhibited: a read from where there is nothing → the board restarts' },
    { at: at('n3'), text: 'the fix: point it at a real variable first · count_press(&presses)' },
    { at: at('n4'), text: 'a pointer never set at all: here the build stops first' },
  ] as Caption[],
};

// ── 10. payoff ─────────────────────────────────────────────────────────────

const PAY_LINE = w('x1', 'That');
export const PAYOFF = {
  amp: w('x1', 'ampersand'),
  star: w('x1', 'star'),
  struct: w('x1', 'struct'),
  arrow: w('x1', 'arrow'),
  line: PAY_LINE,
  recap: [
    { at: PAY_LINE + 1.0, k: '&presses', v: 'the address of presses' },
    { at: PAY_LINE + 1.35, k: '*count = *count + 1;', v: 'the box count points at' },
    { at: PAY_LINE + 1.7, k: 'gpio_config_t io_conf = { .mode = … };', v: 'settings kept together, filled in by name' },
    { at: PAY_LINE + 2.05, k: 'chip->cores', v: 'a field, through a pointer' },
  ],
  next: w('x2', 'Next'),
};

// ── voiceover ─────────────────────────────────────────────────────────────

/** `text` is the script as written; `say` is what the cloned voice reads, if different
 *  ("G P I O", "app main", "E S P log I", numbers as words); `pause` the silence before it */
export type VoLine = { id: string; scene: SceneId; at: number; text: string; say?: string; pause?: number };
export const VOICE = 'chatterbox:mair';
const L = (id: string, scene: SceneId, text: string, o: { say?: string; pause?: number } = {}): VoLine => ({ id, scene, at: at(id), text, ...o });

export const VO: VoLine[] = [
  // 1 · problem
  L('p1', 'problem', "Let's say you want the board to count button presses, like in the GPIO input video. This time, though, you want the counting in a function of its own, so that app_main stays short.", { say: "Let's say you want the board to count button presses, like in the G P I O input video. This time, though, you want the counting in a function of its own, so that app main stays short.", pause: 0.8 }),
  L('p2', 'problem', 'The obvious first try is a function called count_press. It takes the count as its argument, and adds one to it.', { say: 'The obvious first try is a function called count press. It takes the count as its argument, and adds one to it.', pause: 0.8 }),
  L('p3', 'problem', "Then, in app_main, every time the button's level drops from one to zero, you call count_press with presses, and log the count.", { say: "Then, in app main, every time the button's level drops from one to zero, you call count press with presses, and log the count.", pause: 0.6 }),
  L('p4', 'problem', "Let's run it, and press the button three times.", { pause: 0.8 }),
  L('p5', 'problem', 'count_press runs on every press, but the log says zero, every time. The count in app_main never moves.', { say: 'Count press runs on every press. But the log says zero, every time. The count in app main never moves.', pause: 3.4 }),
  L('p6', 'problem', "So why doesn't the change reach app_main?", { say: "So why doesn't the change reach app main?", pause: 0.8 }),
  // 2 · copy
  L('c1', 'copy', 'Think of a page in your notebook. If you give a friend a photocopy of it, whatever they write goes on the copy, and your page stays the same.', { pause: 0.8 }),
  L('c2', 'copy', 'A function call works the same way. The function gets a copy of each argument, never the variable itself.', { pause: 0.6 }),
  L('c3', 'copy', "To see where the copy goes, picture the chip's RAM, the workbench from the chips and boards video, as a long row of numbered boxes.", { pause: 1.0 }),
  L('c4', 'copy', 'Each box holds one byte, a small number from zero to two hundred and fifty-five. And the number on each box is its address.', { pause: 0.6 }),
  L('c5', 'copy', 'A variable is a name for a few of those boxes. presses is an int, a whole number, and an int takes four boxes.', { say: 'A variable is a name for a few of those boxes. Presses is an int, a whole number. And an int takes four boxes.', pause: 0.6 }),
  L('c6', 'copy', 'When app_main calls count_press, the function gets four new boxes of its own, called count, with a copy of the zero inside.', { say: 'When app main calls count press, the function gets four new boxes of its own, called count, with a copy of the zero inside.', pause: 0.8 }),
  L('c7', 'copy', 'It adds one to its copy. Then the function ends, its boxes are cleared away, and presses still holds zero.', { pause: 0.5 }),
  // 3 · pointer
  L('a1', 'pointer', 'So instead of the value, you tell the function where presses lives. Back to the notebook: you tell your friend where it is, and they write on your own page.', { pause: 0.8 }),
  L('a2', 'pointer', 'In C, an ampersand in front of a variable gives you its address. So ampersand presses means the address of presses.', { pause: 1.0 }),
  L('a3', 'pointer', 'A variable that holds an address is called a pointer. In the function, int star count says that count is a pointer to an int.', { say: 'A variable that holds an address is called a pointer. In the function, int, star, count, says that count is a pointer to an int.', pause: 0.8 }),
  L('a4', 'pointer', 'And in front of a pointer, the star means the box it points at. So star count equals star count plus one reads presses, adds one, and writes it back.', { say: 'And in front of a pointer, the star means the box it points at. So, star count equals star count plus one, reads presses, adds one, and writes it back.', pause: 0.8 }),
  L('a5', 'pointer', "The changes are small: a star in the function, and an ampersand in the call. Let's run it again.", { pause: 1.0 }),
  L('a6', 'pointer', 'This time, the log counts one, two, three, because the function changed the real presses.', { pause: 2.8 }),
  L('a7', 'pointer', "That's a pointer: it tells a call where to find something in memory.", { pause: 0.7 }),
  // 4 · struct
  L('s1', 'struct', 'Now, ESP-IDF calls often need a whole group of values. The button, for example, took three calls to set up: its pin, that it listens, and that it has a pull-up.', { say: 'Now, ESP-IDF calls often need a whole group of values. The button, for example, took three calls to set up: its pin, that it listens, and that it has a pull up.', pause: 0.8 }),
  L('s2', 'struct', 'Think of a form, like a parcel label. It has a named box for each answer, a name, a street, a town, and you fill in each box by its name.', { pause: 0.8 }),
  L('s3', 'struct', 'C has the same thing, called a struct. A struct keeps a group of settings together, under one name, and each setting in it is called a field.', { pause: 0.6 }),
  L('s4', 'struct', 'In ESP-IDF, the struct for setting up pins is called gpio_config_t. Its header, gpio.h, the file you include to use it, lists its fields.', { say: 'In ESP-IDF, the struct for setting up pins is called G P I O config T. Its header, G P I O dot H, the file you include to use it, lists its fields.', pause: 0.8 }),
  L('s4b', 'struct', "There are five: the pins, the mode, the pull-up, the pull-down, and the interrupt type, which this program doesn't use.", { say: "There are five: the pins, the mode, the pull up, the pull down, and the interrupt type, which this program doesn't use.", pause: 0.4 }),
  L('s5', 'struct', 'You fill it in like the form, by name. Each line is a dot, the field\'s name, an equals sign, and the value.', { pause: 0.8 }),
  L('s6', 'struct', 'The first value looks odd, but it just means pin eighteen. The field has one switch for each pin, and this turns on switch eighteen, and no other.', { pause: 0.8 }),
  L('s7', 'struct', 'Any field you leave out is set to zero. Here, zero turns the pull-down off, and the interrupt off, which is just what the button needs.', { say: 'Any field you leave out is set to zero. Here, zero turns the pull down off, and the interrupt off, which is just what the button needs.', pause: 0.8 }),
  L('s8', 'struct', 'But leave out the mode, and that\'s zero too. The pin is switched off, and reads zero, like the missing gpio_set_direction call in the GPIO input video.', { say: "But leave out the mode, and that's zero too. The pin is switched off, and reads zero, like the missing G P I O set direction call, in the G P I O input video.", pause: 0.7 }),
  // 5 · gpio_config
  L('g1', 'config', "Then you hand the whole struct to gpio_config, with an ampersand in front. So gpio_config gets the address of io_conf. It doesn't get a copy.", { say: "Then you hand the whole struct to G P I O config, with an ampersand in front. So G P I O config gets the address of I O conf. It doesn't get a copy.", pause: 0.8 }),
  L('g2', 'config', 'That one call does the job of the three calls from the GPIO input video, and its result goes to ESP_ERROR_CHECK, as before.', { say: 'That one call does the job of the three calls from the G P I O input video, and its result goes to E S P error check, as before.', pause: 0.8 }),
  L('g3', 'config', 'Look at how gpio.h declares it. The argument is a pointer to a gpio_config_t, and the word const in front means gpio_config only reads your settings. It never changes them.', { say: 'Look at how G P I O dot H declares it. The argument is a pointer to a G P I O config T. And the word const in front means G P I O config only reads your settings. It never changes them.', pause: 0.8 }),
  L('g4', 'config', "And an address is small: on the ESP32, it's just four bytes, while io_conf is twenty-four. That's how setup calls in ESP-IDF take their settings: a struct, passed by its address.", { say: "And an address is small: on the ESP32, it's just four bytes, while I O conf is twenty-four. That's how setup calls in ESP-IDF take their settings: a struct, passed by its address.", pause: 0.8 }),
  // 6 · esp_chip_info
  L('o1', 'chipinfo', 'A pointer also lets a call hand back more than one value. In the installing Pi video, the code Pi wrote used esp_chip_info to ask the chip about itself.', { say: 'A pointer also lets a call hand back more than one value. In the installing Pie video, the code Pie wrote used E S P chip info, to ask the chip about itself.', pause: 0.8 }),
  L('o2', 'chipinfo', 'You make an esp_chip_info_t called info, and pass its address. The call fills in all four fields: the model, the features, the revision, and the number of cores.', { say: 'You make an E S P chip info T called info, and pass its address. The call fills in all four fields: the model, the features, the revision, and the number of cores.', pause: 0.8 }),
  L('o3', 'chipinfo', 'Then you read one field with a dot: info dot cores. Run it, and the log says this chip has two cores.', { pause: 0.8 }),
  L('o4', 'chipinfo', 'Forget the ampersand, and the build stops with an error: incompatible type for argument one. The call wanted an address, and you gave it the whole struct.', { pause: 1.0 }),
  // 7 · ->
  L('r1', 'arrow', "Now let's move that log line into a function of your own, called log_chip. It takes a pointer to the struct, so you call it with the address of info.", { say: "Now let's move that log line into a function of your own, called log chip. It takes a pointer to the struct, so you call it with the address of info.", pause: 0.8 }),
  L('r2', 'arrow', 'Inside log_chip, chip is a pointer, not the struct. So you reach a field with an arrow, which you type as a minus sign and a greater-than sign. chip arrow cores reads the field called cores.', { say: 'Inside log chip, chip is a pointer, not the struct. So you reach a field with an arrow, which you type as a minus sign and a greater-than sign. Chip arrow cores reads the field called cores.', pause: 0.8 }),
  L('r3', 'arrow', 'The arrow follows the pointer to the struct, and then takes the field.', { pause: 0.5 }),
  L('r4', 'arrow', 'And the const means the same as it did for gpio_config: log_chip only reads the chip info. If it tried to change a field, the build would stop with an error.', { say: 'And the const means the same as it did for G P I O config. Log chip only reads the chip info. If it tried to change a field, the build would stop with an error.', pause: 0.8 }),
  // 8 · text
  L('t1', 'text', "There's one more pointer in the program, at the very top: the TAG line, which you met in the logging video.", { say: "There's one more pointer in the program, at the very top: the tag line, which you met in the logging video.", pause: 0.8 }),
  L('t2', 'text', 'Text in C is a row of characters, one per box, with a zero at the end to mark where it stops. So button takes seven boxes.', { say: 'Text in C is a row of characters, one per box, with a zero at the end to mark where it stops. So, button, takes seven boxes.', pause: 0.6 }),
  L('t3', 'text', 'A char holds one character. So TAG, a const char star, is a pointer to the first one, the b. The const means the text is only read.', { say: 'A char holds one character. So tag, a const char star, is a pointer to the first one, the B. The const means the text is only read.', pause: 0.6 }),
  L('t4', 'text', 'When you hand TAG to ESP_LOGI, it follows the pointer, and prints characters until it reaches the zero.', { say: 'When you hand tag to E S P log I, it follows the pointer, and prints characters until it reaches the zero.', pause: 0.6 }),
  // 9 · NULL
  L('n1', 'nulltrap', "A pointer has to point at a real variable before you follow it. A pointer set to NULL, which is zero, points at nothing. It's how C says: no box yet.", { say: "A pointer has to point at a real variable before you follow it. A pointer set to null, which is zero, points at nothing. It's how C says: no box yet.", pause: 1.0 }),
  L('n2', 'nulltrap', "Follow it anyway, and the chip stops. The monitor prints a Guru Meditation Error, which is the chip's name for a crash.", { pause: 0.8 }),
  L('n2b', 'nulltrap', 'LoadProhibited says the program tried to read where there is nothing to read. Then the board restarts.', { say: 'Load prohibited says the program tried to read where there is nothing to read. Then the board restarts.', pause: 0.6 }),
  L('n3', 'nulltrap', 'You will meet this one. When you see that line, look for a pointer that points at nothing, and point it at a real variable first, like ampersand presses.', { pause: 0.8 }),
  L('n4', 'nulltrap', 'A pointer that you forget to set is just as wrong, but in a case like this one, the build catches it first: count is used uninitialized.', { say: 'A pointer that you forget to set is just as wrong. But in a case like this one, the build catches it first: count is used uninitialized.', pause: 0.8 }),
  // 10 · payoff
  L('x1', 'payoff', "So: an ampersand gives you an address, a star follows it, a struct keeps settings together, and an arrow reaches a field through a pointer. That's pointers and structs.", { say: "So, an ampersand gives you an address, a star follows it, a struct keeps settings together, and an arrow reaches a field through a pointer. That's pointers and structs.", pause: 0.6 }),
  L('x2', 'payoff', 'Next up: C primer: callbacks.', { say: 'Next up: C primer, callbacks.', pause: 1.2 }),
];
