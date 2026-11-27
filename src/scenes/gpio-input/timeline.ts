/**
 * GPIO input — the timeline. Single source of truth for picture AND sound.
 * PURE ESP-IDF: app_main, driver/gpio.h, vTaskDelay(pdMS_TO_TICKS(ms)). No Arduino.
 *
 *   problem → answer (pull-up) → circuit → gpio_reset_pin → gpio_set_direction
 *     → gpio_set_pull_mode → gpio_get_level → demo → counting presses (bounce)
 *     → second knob (pull-up vs pull-down) → payoff ("Next up: Core skills")
 *
 * Every time below is SCENE-RELATIVE. v4 (review pass, 28 Nov 2026): every term defined with a
 * picture (input, read, weak, pull-up via a spring-held lever, microamp, polling, active low,
 * debouncer), no driver source / registers / bit fields on screen, code syntax-coloured, no
 * promises about the course, `printf` instead of the untaught `ESP_LOGI`, numbered render
 * (NUMBER = 2), narrated by the author's cloned voice. Every cue is `w(line, word)` from the
 * generated block (`node scripts/vo-plan.ts gpio-input`). The GPIO 34 log line is real QEMU
 * output (./lab); the count scene's `presses: 1` is printf output, lab re-run pending.
 *
 * Import-free on purpose (type-only imports are erased): Node runs it as-is.
 * Every claim on screen or in the VO is sourced in ./FACTS.md.
 */
import type { Caption, Mark } from '../../components/pwm';

export type InSceneId =
  | 'problem'
  | 'answer'
  | 'circuit'
  | 'reset'
  | 'direction'
  | 'pull'
  | 'read'
  | 'demo'
  | 'count'
  | 'pulls'
  | 'payoff';

export const FPS = 30;
export const SECTION = '1-basic-gpio';
/** Position in its module (intro = 0); prefixes the files in out/<section>/. */
export const NUMBER = 2;

// ── generated: VO plan (node scripts/vo-plan.ts gpio-input) — do not edit by hand ──
export const VO_AT: Record<string, number> = {"p1":0.8,"p1b":4.74,"p1c":12.2,"p2":21.14,"p3":31.54,"p4":41.08,"a0":0.6,"a1":12,"a2":24.78,"a3":33.64,"c1":0.5,"c2":12.88,"c3":29.98,"r1":0.5,"r2":8.16,"r3":21.1,"s1":0.5,"s2":9.54,"s3":18.76,"s4":31.06,"u1":0.5,"u2":13.06,"u3":28.46,"u3b":38.8,"u4":46.78,"u5":57.02,"g1":0.5,"g2":8.22,"g3":21.3,"g4":28.66,"d1":0.5,"d2":10.4,"d2b":23.28,"d3":26.68,"e1":0.5,"e2":8.42,"e3":18.76,"e4":26.98,"e5":35.6,"e6":48.62,"k1":0.5,"k2":9.68,"k3":19.72,"x1":0.5,"x2":8.72};
export const SCENE_DUR: Record<string, number> = {"problem":46.46,"answer":43.44,"circuit":47.26,"reset":30.06,"direction":47.48,"pull":73.04,"read":39.68,"demo":40.02,"count":67.34,"pulls":30.88,"payoff":15.66};
export const VO_WORDS: Record<string, [string, number][]> = {
  p1: [["Let's",0],["say",0.3],["you",0.38],["want",0.5],["a",0.62],["program",0.78],["to",1.12],["know",1.4],["when",1.78],["someone",2.14],["presses",2.44],["a",2.78],["button.",2.96]],
  p1b: [["In",0],["the",0.2],["GPIO",0.34],["output",1.36],["video,",2.26],["your",3.16],["code",3.26],["drove",3.58],["a",3.86],["pin.",4.06],["It",4.74],["pushed",4.86],["the",5.04],["wire",5.24],["high",5.46],["or",5.88],["low.",6.26]],
  p1c: [["This",0],["time,",0.32],["the",1.28],["pin",1.38],["listens",1.56],["instead.",1.9],["Your",3],["code",3.1],["reads",3.4],["it",3.68],["and",3.94],["gets",4.26],["back",4.42],["its",4.6],["level",4.8],["high",5.04],["or",5.32],["low.",5.52],["A",6.24],["pin",6.4],["that",6.58],["listens",6.8],["is",7.24],["called",7.68],["an",7.9],["input.",8.06]],
  p2: [["The",0],["obvious",0.26],["first",0.6],["try",0.92],["is",1.26],["to",1.48],["wire",1.62],["the",1.9],["button",2.08],["from",2.32],["a",2.52],["pin",2.68],["to",2.86],["ground",3.04],["and",3.48],["read",4.16],["the",4.34],["pin.",4.5],["Press",5.28],["the",5.4],["button",5.6],["and",5.94],["the",6.44],["pin",6.56],["is",6.76],["tied",6.92],["to",7.24],["zero",7.48],["volts,",7.76],["so",8.44],["your",8.68],["code",8.8],["reads",9.04],["zero.",9.34]],
  p3: [["But",0],["when",0.26],["you",0.38],["let",0.5],["go,",0.64],["the",1.42],["pin",1.58],["is",1.86],["connected",2.12],["to",2.54],["nothing",2.74],["at",3.02],["all.",3.16],["It",3.88],["floats.",3.94],["It",4.98],["might",5.08],["read",5.22],["one.",5.48],["It",6.06],["might",6.16],["read",6.42],["zero.",6.76],["And",7.72],["it",7.8],["can",7.88],["change",8],["on",8.28],["its",8.42],["own.",8.52]],
  p4: [["So",0],["how",0.32],["do",0.4],["you",0.48],["give",0.52],["a",0.64],["pin",0.76],["a",0.84],["level",1.02],["when",1.28],["nothing",1.7],["is",2.04],["driving",2.24],["it?",2.56]],
  a0: [["Think",0],["of",0.3],["a",0.42],["lever",0.56],["held",0.8],["up",1.08],["by",1.38],["a",1.54],["weak",1.72],["spring.",1.86],["Left",2.78],["alone,",2.88],["it",3.74],["rests",3.8],["up.",4.1],["Push",4.84],["it",4.98],["down",5.14],["and",5.44],["your",5.82],["hand",5.94],["easily",6.34],["beats",6.9],["the",7.36],["spring.",7.56],["Let",8.34],["go",8.44],["and",8.78],["the",9.2],["spring",9.34],["lifts",9.66],["it",9.96],["back",10.1],["up.",10.26]],
  a1: [["The",0],["fix",0.24],["works",0.4],["the",0.62],["same",0.8],["way.",1.02],["A",1.76],["weak",1.86],["resistor,",2.08],["one",3.24],["that",3.4],["lets",3.58],["only",3.72],["a",4.1],["trickle",4.34],["of",4.6],["current",4.82],["through,",5.12],["connects",6.04],["the",6.22],["pin",6.42],["to",6.6],["3",6.8],[".3",7.06],["volts.",7.54],["It",8.52],["holds",8.6],["the",8.82],["pin",9],["high",9.18],["as",9.6],["long",10.26],["as",10.5],["nothing",10.66],["stronger",10.92],["is",11.4],["in",11.62],["charge.",11.8]],
  a2: [["When",0],["you",0.22],["press",0.34],["the",0.56],["button,",0.74],["its",1.54],["direct",1.64],["path",1.98],["to",2.28],["ground",2.48],["is",2.88],["far",3.4],["stronger",3.7],["than",4.26],["the",4.42],["resistor,",4.54],["so",5.46],["the",5.64],["button",5.84],["wins",6.06],["and",6.44],["the",6.96],["pin",7.12],["drops",7.32],["to",7.74],["zero.",7.96]],
  a3: [["So,",0],["released",0.5],["reads",0.68],["1",1.12],["and",1.5],["pressed",2.08],["reads",2.4],["0.",2.84],["That",3.82],["weak",4.08],["resistor",4.28],["is",4.78],["called",5.08],["a",5.24],["pull",5.4],["up",5.54],["because",5.8],["it",6.08],["pulls",6.26],["the",6.5],["pin",6.7],["up",6.82],["to",6.96],["high.",7.14]],
  c1: [["On",0],["the",0.22],["breadboard,",0.34],["one",1.32],["leg",1.46],["of",1.6],["the",1.68],["button",1.78],["goes",2.06],["to",2.6],["GPIO18",2.86],["and",4.7],["the",5.44],["other",5.56],["leg",5.78],["goes",6.04],["to",6.24],["ground.",6.4],["You",7.18],["don't",7.28],["need",7.4],["a",7.54],["resistor",7.64],["because",8.08],["the",8.84],["ESP32",9.06],["has",10.14],["the",10.6],["pull",10.76],["-up",10.94],["built",11.1],["in.",11.26]],
  c2: [["So",0],["why",0.3],["GPIO18?",0.52],["It",2.52],["isn't",2.62],["a",2.76],["strapping",2.92],["pin,",3.26],["one",4.04],["the",4.24],["chip",4.38],["reads",4.6],["at",4.92],["reset",5.14],["to",5.54],["decide",5.82],["how",6.26],["to",6.44],["start",6.58],["up.",6.76],["It",7.38],["isn't",7.48],["wired",7.84],["to",8.06],["the",8.26],["flash",8.48],["chip",8.7],["where",9.14],["your",9.58],["program",9.72],["is",10],["stored.",10.2],["And",10.98],["it",11.08],["has",11.18],["a",11.34],["pull",11.48],["-up",11.64],["built",11.78],["-in,",11.96],["which",12.72],["GPIO34",13],["-39",14.84],["don't",15.66],["have.",16.02]],
  c3: [["The",0],["chip's",0.26],["datasheet,",0.64],["its",1.34],["official",1.44],["spec",1.92],["sheet,",2.2],["guarantees",2.98],["that",3.34],["the",3.62],["pin",3.8],["reads",3.92],["one",4.28],["above",4.54],["2",4.9],[".475",5.3],["volts",6.42],["and",6.88],["zero",7.5],["below",7.8],["0",8.12],[".825",8.4],["volts.",9.32],["In",10.52],["between,",10.66],["it",11.48],["promises",11.58],["nothing,",12.08],["and",13.12],["that's",13.22],["exactly",13.48],["where",14],["a",14.2],["floating",14.36],["pin",14.58],["lives.",14.88]],
  r1: [["In",0],["AppMain,",0.28],["you",1.18],["start",1.28],["the",1.5],["same",1.62],["way",1.88],["as",2.18],["for",2.36],["an",2.5],["output,",2.64],["GPIO",3.66],["reset",4.68],["pin",5.48],["with",5.92],["a",6.44],["buttons",6.54],["pin.",6.76]],
  r2: [["It",0],["puts",0.22],["the",0.38],["pin",0.6],["in",0.72],["a",0.86],["known",1],["state,",1.18],["a",2.22],["plain",2.36],["GPIO",2.58],["with",3.22],["its",4.08],["output,",4.26],["the",5],["driving",5.06],["side",5.34],["off",5.84],["and",6.44],["to",7.08],["save",7.22],["power",7.5],["a",7.9],["weak",8.12],["pull",8.28],["up",8.54],["on.",8.68],["But",9.36],["the",9.46],["input,",9.62],["the",10.32],["listening",10.42],["side,",10.68],["is",11.26],["switched",11.52],["off",11.78],["too.",11.98]],
  r3: [["So",0],["right",0.3],["now,",0.46],["the",1.32],["pin",1.32],["can't",1.52],["be",1.94],["read",2.04],["at",2.22],["all.",2.34],["GPI",3.08],["OGET",3.68],["LEVEL",4.34],["RETURN",4.72],["0,",5.18],["whatever",6],["the",6.22],["button",6.44],["does.",6.6]],
  s1: [["Next,",0],["GPI",0.96],["OSET",1.52],["Direction",2.08],["makes",2.48],["it",2.96],["an",3.06],["input.",3.18],["It",4.02],["takes",4.12],["two",4.34],["arguments,",4.6],["the",5.68],["pin",5.82],["and",6.06],["the",6.52],["mode,",6.64],["which",7.28],["is",7.5],["what",7.6],["the",7.7],["pin",7.82],["does.",8]],
  s2: [["GPI",0.36],["O",0.92],["mode",1.34],["input",1.58],["switches",2.1],["the",2.58],["pin's",2.82],["input",3.14],["on",3.4],["and",3.72],["leaves",4.28],["its",4.48],["output",4.68],["off.",4.9],["The",5.76],["pin",5.88],["listens",6.04],["to",6.34],["its",6.58],["wire",6.7],["and",7.12],["never",7.68],["drives",7.92],["it.",8.28]],
  s3: [["If",0],["you",0.24],["forget",0.34],["this",0.58],["line,",0.8],["GPIO",1.56],["Get",2.5],["Level",3.16],["always",3.52],["returns",4.06],["zero.",4.5],["With",5.52],["a",5.6],["button",5.76],["to",5.96],["ground,",6.1],["zero",7.02],["means",7.24],["pressed,",7.5],["so",8.4],["your",8.64],["program",8.78],["thinks",9.24],["the",9.66],["button",9.86],["is",10.1],["held",10.46],["down",10.64],["forever.",11.06]],
  s4: [["Input",0],["mode",0.42],["works",0.64],["on",1.02],["every",1.38],["GPIO,",1.84],["even",3.4],["34",3.62],["to",4.18],["39.",4.38],["The",5.32],["error",5.48],["you",5.64],["saw",5.82],["on",6.08],["pin",6.3],["34",6.54],["in",7.1],["the",7.32],["GPIO",7.48],["output",8.68],["video",9.52],["only",10],["applies",10.48],["to",10.96],["outputs.",11.2],["Those",12.26],["pins",12.46],["can",12.68],["listen,",12.86],["but",13.48],["they",13.6],["can't",13.76],["drive.",14.1]],
  u1: [["Then,",0],["GPIO",1.22],["Set",1.22],["Pull",2.26],["mode",2.56],["chooses",3.06],["the",3.6],["pin's",3.92],["default",4.3],["level,",4.7],["the",5.62],["level",5.76],["it",5.96],["rests",6.06],["at",6.4],["when",6.56],["nothing",6.68],["else",6.94],["is",7.2],["driving",7.38],["it.",7.68],["Again,",8.34],["it",9.08],["takes",9.14],["two",9.42],["arguments,",9.66],["the",10.6],["pin",10.76],["and",11.08],["the",11.5],["pull.",11.64]],
  u2: [["There",0],["are",0.24],["four",0.48],["choices.",0.64],["Up",1.86],["only,",2.02],["down",3],["only,",3.16],["both",4],["at",4.12],["once",4.32],["or",4.62],["none,",4.82],["which",5.56],["leaves",5.74],["the",5.98],["pin",6.22],["floating.",6.42],["GPIO",7.42],["pull",8.08],["-up",8.88],["only",9.12],["connects",9.54],["the",9.92],["built",10.12],["-in",10.28],["resistor",10.44],["to",10.86],["3",11.32],[".3",11.78],["volts",12.42],["and",12.86],["disconnects",13.42],["the",14],["one",14.1],["to",14.28],["ground.",14.4]],
  u3: [["That",0],["resistor",0.28],["is",0.74],["about",1.12],["45",1.34],["kiloohms.",2.22],["That's",3.54],["45",3.82],[",000",4.26],["ohms.",4.82],["When",5.66],["you",5.78],["press",5.86],["the",6.08],["button,",6.26],["about",7.06],["73",7.16],["microamps",7.88],["flow",8.78],["through",9.32],["it.",9.74]],
  u3b: [["A",0],["micro",0.26],["amp",0.54],["is",0.8],["a",1.04],["millionth",1.32],["of",1.82],["an",1.84],["amp,",1.98],["so",2.76],["that",2.8],["is",2.92],["about",3.04],["80",3.26],["times",3.6],["less",4],["than",4.36],["the",4.52],["LED",4.66],["took,",5.02],["which",5.82],["is",5.9],["tiny",6.1],["and",6.42],["harmless.",6.9]],
  u4: [["GPIO",0.54],["reset",0.98],["pin",1.42],["had",1.72],["already",1.9],["turned",2.16],["the",2.38],["pull",2.52],["up",2.66],["on,",2.82],["but",3.42],["only",3.56],["as",3.82],["a",4],["side",4.18],["effect.",4.36],["Say",5.3],["it",5.44],["in",5.54],["your",5.62],["code,",5.76],["so",6.5],["the",6.68],["next",6.78],["person",6.92],["who",7.3],["reads",7.48],["it",7.86],["knows",8.04],["the",8.4],["button",8.66],["needs",8.9],["it.",9.22]],
  u5: [["On",0],["GP",0.26],["I",0.82],["-034,",1.46],["there's",2.96],["no",3.1],["resistor",3.24],["to",3.66],["connect.",3.92],["The",4.8],["call",4.86],["prints",5.04],["an",5.3],["error",5.46],["in",5.62],["the",5.76],["log,",5.88],["but",6.5],["then",6.6],["returns",6.74],["ESP",7.24],["OK",8.06],["anyway,",8.44],["so",9.58],["ESP",9.82],["error",10.4],["check",10.68],["won't",10.94],["catch",11.26],["it.",11.44],["Pins",12.18],["like",12.36],["that",12.52],["need",12.72],["a",12.98],["resistor",13.14],["on",13.5],["the",13.7],["board.",13.8]],
  g1: [["Now",0],["you",0.24],["can",0.36],["read",0.52],["it.",0.72],["GpioGetLevel",2.48],["takes",3.2],["the",3.5],["pin",3.7],["and",4],["returns",4.6],["its",4.96],["level,",5.14],["1",5.9],["or",6.32],["0.",6.62]],
  g2: [["Notice",0],["what",0.38],["it",0.54],["returns.",0.64],["A",1.68],["plain",1.86],["int,",2.08],["a",2.68],["whole",2.88],["number,",3.04],["not",3.92],["a",4.1],["result",4.24],["code",4.44],["like",4.76],["ESPOK.",4.98],["There's",6.58],["no",6.8],["error",6.96],["to",7.2],["check,",7.38],["so",8.06],["don't",8.3],["wrap",8.74],["it",8.96],["in",9.1],["ESPErrorCheck",9.24],["where",10.56],["a",11.08],["1",11.26],["would",11.42],["look",11.58],["like",11.78],["a",11.92],["failure.",12.12]],
  g3: [["The",0],["value",0.24],["is",0.6],["a",0.82],["snapshot,",1.04],["the",2.04],["level",2.18],["at",2.36],["the",2.48],["moment",2.58],["you",2.8],["ask.",3],["It",3.9],["doesn't",4],["wait",4.28],["for",4.5],["a",4.72],["press,",4.9],["and",5.68],["it",5.76],["doesn't",5.9],["remember",6.22],["one.",6.46]],
  g4: [["And",0],["with",0.24],["a",0.36],["pull",0.46],["up,",0.64],["pressed",1.44],["reads",1.6],["zero.",1.94],["So",2.98],["compare",3.04],["the",3.38],["level",3.56],["with",3.72],["zero",3.96],["and",4.34],["you",4.84],["get",4.96],["the",5.08],["answer",5.3],["you",5.5],["mean.",5.64],["This",6.32],["is",6.42],["called",6.54],["active",6.7],["low.",7.16],["Zero",8.14],["means",8.36],["pressed.",8.62]],
  d1: [["Now",0],["put",0.24],["it",0.38],["all",0.48],["together.",0.6],["Set",1.62],["up",1.72],["the",1.84],["LED",2.02],["and",2.54],["the",3.08],["button.",3.22],["Then",4.08],["forever",4.22],["read",4.72],["the",5.38],["button,",5.56],["copy",6.26],["its",6.48],["state",6.66],["to",6.9],["the",7.08],["LED,",7.24],["and",8.28],["wait",8.38],["one",8.58],["tick.",8.86]],
  d2: [["10",0],["milliseconds",0.34],["is",0.9],["one",1.5],["tick,",1.92],["which",2.7],["is",2.86],["the",2.98],["shortest",3.16],["wait",3.44],["there",3.8],["is.",4],["So",4.9],["the",5.02],["loop",5.18],["reads",5.38],["the",5.7],["button",5.86],["about",6.22],["a",6.5],["hundred",6.7],["times",6.94],["a",7.32],["second",7.54],["and",7.84],["in",8.38],["between",8.56],["your",8.94],["program",9.58],["sleeps,",9.98],["which",10.82],["leaves",11.08],["the",11.36],["processor",11.56],["free.",12.02]],
  d2b: [["Reading",0],["a",0.3],["pen",0.46],["again",0.62],["and",1.04],["again",1.3],["like",1.62],["this",1.78],["is",1.96],["called",2.1],["polling.",2.28]],
  d3: [["Press",0],["the",0.3],["button",0.52],["and",0.8],["the",1.38],["LED",1.54],["follows",1.98],["within",2.58],["10",3.02],["milliseconds.",3.5],["In",4.72],["one",4.84],["engineer's",5.04],["test,",5.62],["a",6.36],["delay",6.42],["of",6.76],["50",7.04],["milliseconds",7.42],["already",8.02],["felt",8.62],["instant.",8.98]],
  e1: [["Now",0],["let's",0.36],["count",0.76],["presses.",0.92],["Counting",1.98],["zeros",2.38],["doesn't",2.88],["work.",3.44],["If",4.16],["you",4.26],["hold",4.38],["the",4.58],["button",4.72],["for",4.92],["one",5.14],["second,",5.34],["that's",6.22],["a",6.44],["hundred",6.48],["zeros.",6.72]],
  e2: [["A",0],["press",0.26],["is",0.5],["a",0.64],["change,",0.8],["one,",1.86],["then",2.4],["zero,",2.54],["so",3.52],["remember",3.68],["the",4],["last",4.22],["level,",4.6],["count",5.5],["a",5.62],["press",5.82],["only",6.04],["when",6.46],["the",6.64],["level",6.8],["drops",6.98],["from",7.36],["one",7.58],["to",7.76],["zero,",7.96],["and",8.94],["print",9.04],["the",9.26],["count.",9.4]],
  e3: [["But",0],["zoom",0.28],["in",0.52],["on",0.64],["that",0.74],["drop,",0.9],["and",1.56],["you'll",1.6],["see",1.84],["that",2.04],["a",2.18],["real",2.28],["switch",2.78],["bounces.",3.28],["The",4.42],["metal",4.5],["contacts",4.72],["hit,",5.2],["spring",5.86],["apart,",6.14],["and",7.1],["hit",7.22],["again.",7.3]],
  e4: [["The",0],["same",0.24],["engineer",0.46],["timed",0.9],["real",1.54],["switches.",1.86],["On",2.96],["average,",3.08],["they",4],["bounce",4.06],["for",4.34],["about",4.6],["one",4.84],["and",5.18],["a",5.26],["half",5.4],["milliseconds",5.56],["and",6.16],["the",6.78],["worst",6.96],["one",7.12],["for",7.36],["six.",7.54]],
  e5: [["If",0],["you",0.24],["read",0.4],["the",0.58],["pen",0.76],["a",0.98],["million",1.28],["times",1.64],["a",2],["second,",2.16],["one",3.06],["press",3.2],["can",3.5],["count",3.7],["as",4.1],["several.",4.34],["If",5.26],["you",5.42],["read",5.58],["it",5.76],["every",5.98],["10",6.3],["milliseconds,",6.58],["at",7.84],["most",7.88],["one",8.22],["reading",8.56],["lands",8.86],["inside",9.34],["the",9.8],["balance,",10],["so",10.68],["one",10.78],["press",11.1],["gives",11.46],["one",11.74],["count.",12]],
  e6: [["That",0],["one",0.34],["-tick",0.66],["delay",0.86],["is",1.28],["your",1.9],["debouncer.",2.14],["It",3.28],["is",3.38],["what",3.48],["makes",3.62],["the",3.9],["bounce",4.1],["invisible.",4.4],["The",5.48],["ESP32",5.56],["has",6.5],["nothing",7.04],["built",7.52],["in",7.86],["to",8.08],["filter",8.18],["this",8.58],["out,",8.78],["so",9.4],["it's",9.62],["your",9.76],["code",9.86],["job.",10.1],["Most",10.98],["switches",11.16],["settle",11.58],["well",12.24],["within",12.56],["10",12.98],["milliseconds,",13.48],["but",14.34],["a",14.66],["bad",14.78],["one",15.06],["can",15.34],["bounce",15.52],["for",15.86],["longer.",16.02]],
  k1: [["You",0],["can",0.2],["also",0.32],["flip",0.52],["the",0.88],["whole",1.06],["thing",1.2],["around.",1.48],["Wire",2.4],["the",2.56],["button",2.74],["to",2.96],["3",3.16],[".3V",3.54],["instead",4.36],["and",4.86],["choose",5.5],["GPIO",5.78],["pull",6.92],["down",7.88],["only.",8.18]],
  k2: [["Now",0],["released",0.34],["reads",0.72],["0",1.18],["and",1.76],["pressed",2.38],["reads",2.74],["1.",3.04],["It's",3.8],["the",3.92],["same",4.04],["resistor",4.32],["and",4.78],["the",5.1],["same",5.24],["tiny",5.62],["current,",6.12],["but",6.76],["with",6.94],["the",7.08],["opposite",7.3],["meaning,",7.66],["active",8.66],["high.",8.92]],
  k3: [["Just",0],["never",0.22],["turn",0.38],["on",0.56],["both.",0.72],["Two",1.58],["equal",1.72],["resistors",2.14],["split",2.76],["the",3.26],["voltage",3.48],["in",3.9],["half",4.08],["to",4.56],["about",5.02],["1",5.28],[".65",5.66],["volts",6.38],["right",6.78],["in",7.44],["the",7.56],["zone",7.66],["the",7.82],["datasheet",7.98],["doesn't",8.44],["promise.",8.86]],
  x1: [["So,",0],["make",1.06],["the",1.14],["pin",1.34],["an",1.46],["input,",1.62],["give",2.4],["it",2.5],["a",2.6],["pull,",2.72],["and",3.44],["read",3.52],["its",3.76],["level.",3.94],["That's",4.72],["a",4.98],["GPIO",5.06],["input.",5.98]],
  x2: [["Next",0],["up,",0.32],["core",0.94],["skills.",1.06]],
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

// ── scenes ─────────────────────────────────────────────────────────────────

export const TAIL: Record<string, number> = { problem: 2.6, answer: 2.4, circuit: 2.0, reset: 2.0, direction: 2.0, pull: 2.0, read: 2.0, demo: 4.0, count: 2.4, pulls: 2.0, payoff: 5.4 };
const dur = (id: string, fallback: number) => SCENE_DUR[id] ?? fallback;
export const SCENES: { id: InSceneId; dur: number }[] = (
  [
    ['problem', 29.2],
    ['answer', 21.4],
    ['circuit', 34.8],
    ['reset', 23.6],
    ['direction', 34.6],
    ['pull', 51.3],
    ['read', 31.1],
    ['demo', 32.6],
    ['count', 57.3],
    ['pulls', 25.7],
    ['payoff', 9.6],
  ] as [InSceneId, number][]
).map(([id, f]) => ({ id, dur: dur(id, f) }));
export type SceneId = InSceneId;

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
export const INPUT_FRAMES = Math.round(SECONDS * FPS);

// ── shared numbers (FACTS.md) ──────────────────────────────────────────────

export const BTN = 18;
export const BTN_MODULE_PIN = 30; // WROOM-32E: IO18 is module pin 30
export const GND_MODULE_PIN = 38; // the GND pad at the top of the same side
export const LED_PIN = 2;
export const VDD = 3.3;
export const VIH = 0.75 * VDD; // 2.475
export const VIL = 0.25 * VDD; // 0.825
export const R_PULL_K = 45;
export const PULL_UA = (VDD / (R_PULL_K * 1000)) * 1e6; // ≈ 73
export const TICK_MS = 10; // pdMS_TO_TICKS(10) = 1 tick at CONFIG_FREERTOS_HZ = 100

/** a floating input: wanders through the undefined band (illustrative, deterministic) */
export function floatV(s: number): number {
  const v = 1.65 + 1.15 * Math.sin(2.3 * s + 0.4) + 0.55 * Math.sin(5.9 * s + 1.3) + 0.35 * Math.sin(13.7 * s + 2.1);
  return Math.min(VDD, Math.max(0, v));
}
/** what gpio_get_level reads at voltage v: 0, 1, or a coin-flip inside the undefined band */
export function readAt(v: number, salt: number): 0 | 1 {
  if (v >= VIH) return 1;
  if (v <= VIL) return 0;
  const h = Math.sin(salt * 12.9898 + v * 78.233) * 43758.5453;
  return h - Math.floor(h) > 0.5 ? 1 : 0;
}

/** press windows → is the button down at scene time t? */
export const downAt = (presses: [number, number][], t: number) => presses.some(([a, b]) => t >= a && t < b);

// ── 1. the problem ─────────────────────────────────────────────────────────

export const PROBLEM = {
  want: at('p1'),
  button: w('p1', 'button'),
  /** the button is pressed on screen while "presses" is said */
  wantPress: [w('p1', 'presses'), w('p1', 'presses', 0, 0.9)] as [number, number],
  /** callback: an output drives (the GPIO output video's pin) */
  drove: w('p1b', 'drove'),
  /** this video: an input listens */
  listens: w('p1c', 'listens'),
  input: w('p1c', 'input'),
  /** the first try: the diagram takes over */
  diagram: at('p2'),
  wire: w('p2', 'ground'),
  press: w('p2', 'Press'),
  zeroV: w('p2', 'volts', 0, -0.6),
  readsZero: w('p2', 'reads'),
  letGo: w('p3', 'go'),
  nothing: w('p3', 'nothing'),
  floats: w('p3', 'floats'),
  one: w('p3', '1'),
  zero: w('p3', '0'),
  own: w('p3', 'own'),
  question: at('p4'),
  /** the program reads every 0.5 s on screen (an illustrative loop) */
  readEvery: 0.5,
};

// ── 2. the answer ──────────────────────────────────────────────────────────

export const ANSWER = {
  /** the real-world example first: a lever held up by a weak spring */
  lever: at('a0'),
  spring: w('a0', 'spring'),
  leverPress: [w('a0', 'Push'), w('a0', 'Let')] as [number, number],
  lifts: w('a0', 'lifts'),
  /** then the pin diagram beside it; the lever stays while the mapping is said */
  diagramIn: at('a1'),
  resistor: w('a1', 'resistor'),
  volts: w('a1', 'volts', 0, -0.6),
  high: w('a1', 'high'),
  press: w('a2', 'press'),
  takes: w('a2', 'wins'),
  zero: w('a2', 'zero'),
  release: at('a3') - 0.15,
  released: w('a3', 'released'),
  pressed: w('a3', 'pressed'),
  pressed2: w('a3', 'pressed', 0, 0.74),
  word: w('a3', 'pull'),
};

// ── 3. the circuit ─────────────────────────────────────────────────────────

export const CIRCUIT = {
  views: { wiring: at('c1'), pins: at('c2'), bands: at('c3') },
  wiring: {
    leg: w('c1', 'leg'),
    gpio18: w('c1', 'goes'),
    ground: w('c1', 'ground'),
    noR: w('c1', 'need'),
    builtIn: w('c1', 'built'),
  },
  pins: {
    strap: w('c2', 'strapping'),
    flash: w('c2', 'flash'),
    pullup: w('c2', 'pull'),
    noPull: w('c2', "don't"),
  },
  bands: {
    one: w('c3', 'one'),
    vih: w('c3', 'volts', 0, -1.2),
    zero: w('c3', 'zero'),
    vil: w('c3', 'volts', 1, -1.2),
    between: w('c3', 'between'),
    floating: w('c3', 'floating'),
  },
  captions: [
    { at: at('c1'), text: 'GPIO 18 → button → GND · the pull-up is built into the chip' },
    { at: at('c2'), text: 'GPIO 18: not a strapping pin · not wired to the flash · has a built-in pull-up (34–39 have none)' },
    { at: at('c3'), text: 'guaranteed: 1 above 2.475 V · 0 below 0.825 V · in between: undefined' },
  ] as Caption[],
};

// ── 4. gpio_reset_pin ──────────────────────────────────────────────────────

export const RESET = {
  code: 'gpio_reset_pin(BUTTON);',
  run: w('r1', 'reset'),
  args: [{ token: 'BUTTON', at: w('r1', 'button'), title: 'pin', value: 'GPIO_NUM_18', sub: '#define BUTTON GPIO_NUM_18' }],
  views: { state: at('r2'), read: at('r3') },
  state: {
    known: w('r2', 'known'),
    gpio: w('r2', 'plain'),
    output: w('r2', 'output'),
    pullup: w('r2', 'pull'),
    input: w('r2', 'input'),
  },
  read: {
    cant: w('r3', 'read'),
    zero: w('r3', 'zero'),
    /** the button is pressed on screen while it still reads 0 */
    presses: [
      [w('r3', 'read', 0, 0.36), w('r3', 'read', 0, 1.56)],
      [w('r3', 'zero', 0, 0.76), w('r3', 'zero', 0, 1.96)],
    ] as [number, number][],
  },
  captions: [
    { at: at('r1'), text: 'gpio_reset_pin(BUTTON) — the same first step as for the LED' },
    { at: at('r2'), text: 'reset → plain GPIO · output (driving) off · weak pull-up on · input (listening) OFF' },
    { at: at('r3'), text: 'input off → gpio_get_level() returns 0, pressed or not' },
  ] as Caption[],
};

// ── 5. gpio_set_direction ──────────────────────────────────────────────────

export const DIRECTION = {
  code: 'gpio_set_direction(BUTTON, GPIO_MODE_INPUT);',
  run: w('s1', 'direction'),
  args: [
    { token: 'BUTTON', at: w('s1', 'pin'), title: 'pin', value: 'GPIO_NUM_18', sub: 'which pin' },
    { token: 'GPIO_MODE_INPUT', at: w('s1', 'mode'), title: 'mode', value: 'GPIO_MODE_INPUT', sub: 'what the pin does' },
  ],
  views: { buffer: at('s2'), forget: at('s3'), any: at('s4') },
  buffer: {
    on: w('s2', 'switches'),
    buffer: w('s2', 'on'),
    driverOff: w('s2', 'output'),
    listens: w('s2', 'listens'),
  },
  forget: {
    line: w('s3', 'line'),
    zero: w('s3', 'zero'),
    pressed: w('s3', 'pressed'),
    forever: w('s3', 'forever'),
  },
  any: {
    every: w('s4', 'every'),
    gpio34: w('s4', 'even', 0, 0.3),
    outputs: w('s4', 'outputs'),
    listen: w('s4', 'listen'),
  },
  captions: [
    { at: at('s1'), text: 'gpio_set_direction(pin, mode) — the mode is what the pin does' },
    { at: at('s2'), text: 'GPIO_MODE_INPUT: input (listening) on · output (driving) off' },
    { at: at('s3'), text: 'forget it → gpio_get_level() is always 0 → with a button to GND, "pressed" forever' },
    { at: at('s4'), text: 'input mode works on every GPIO — even 34–39, which can listen but not drive' },
  ] as Caption[],
};

// ── 6. gpio_set_pull_mode ──────────────────────────────────────────────────

/** QEMU, lab/logs/v1.log: the pull on GPIO 34 */
export const LOG_PULL_34 = 'E (1583) gpio: gpio_pullup_en(88): GPIO number error (input-only pad has no internal PU)';

export const PULL = {
  code: 'gpio_set_pull_mode(BUTTON, GPIO_PULLUP_ONLY);',
  run: w('u1', 'pull'),
  args: [
    { token: 'BUTTON', at: w('u1', 'pin', 1), title: 'pin', value: 'GPIO_NUM_18', sub: 'which pin' },
    { token: 'GPIO_PULLUP_ONLY', at: w('u1', 'pull', 1), title: 'pull', value: 'GPIO_PULLUP_ONLY', sub: 'the default level' },
  ],
  views: { modes: at('u2'), current: at('u3'), already: at('u4'), gpio34: at('u5') },
  defaultLevel: w('u1', 'rests'),
  modes: {
    up: w('u2', 'up'),
    down: w('u2', 'down'),
    both: w('u2', 'both'),
    floating: w('u2', 'floating'),
    connects: w('u2', 'connects'),
    disconnects: w('u2', 'disconnects'),
  },
  current: {
    k45: w('u3', 'about', 0, 0.3),
    press: w('u3', 'press'),
    ua: w('u3', 'flow', 0, -1.0),
    micro: w('u3b', 'micro'),
    eighty: w('u3b', 'times', 0, -0.3),
    harmless: w('u3b', 'harmless'),
    release: w('u3b', 'harmless', 0, 0.8),
  },
  already: {
    reset: w('u4', 'reset'),
    side: w('u4', 'side'),
    say: w('u4', 'Say'),
    reader: w('u4', 'reads'),
  },
  gpio34: {
    code: at('u5') + 0.26,
    none: w('u5', 'resistor'),
    log: w('u5', 'prints'),
    ok: w('u5', 'returns'),
    check: w('u5', 'catch', 0, -1.2),
    board: w('u5', 'need'),
  },
  captions: [
    { at: at('u1'), text: 'gpio_set_pull_mode(pin, pull) — the default level: where the pin rests when nothing drives it' },
    { at: at('u2'), text: 'GPIO_PULLUP_ONLY: the built-in resistor to 3.3 V connected · the one to GND disconnected' },
    { at: at('u3'), text: '45 kΩ = 45 000 Ω · 3.3 V ÷ 45 kΩ ≈ 73 µA when pressed (datasheet: ~75 µA)' },
    { at: at('u3b'), text: '1 µA = a millionth of an amp · the LED took ~5.9 mA, about 80× more' },
    { at: at('u4'), text: 'gpio_reset_pin turned it on as a side effect — say it on purpose' },
    { at: at('u5'), text: 'GPIO 34–39: no pull resistors · prints an error, returns ESP_OK → add a resistor on the board' },
  ] as Caption[],
};

// ── 7. gpio_get_level ──────────────────────────────────────────────────────

export const READ = {
  code: 'int level = gpio_get_level(BUTTON);',
  run: w('g1', 'level'),
  args: [
    { token: 'int', at: w('g1', 'returns'), title: 'returns', value: 'int · 1 or 0', sub: 'the level, right now' },
    { token: 'BUTTON', at: w('g1', 'pin'), title: 'pin', value: 'GPIO_NUM_18', sub: 'which pin' },
  ],
  views: { ret: at('g2'), snap: at('g3'), compare: at('g4') },
  ret: {
    plain: w('g2', 'plain'),
    notErr: w('g2', 'not'),
    wrap: w('g2', 'wrap'),
    fail: w('g2', 'failure'),
  },
  snap: {
    moment: w('g3', 'moment'),
    wait: w('g3', 'wait'),
    remember: w('g3', 'remember'),
    /** a short press that slips between two reads */
    press: [w('g3', 'wait', 0, 0.74), w('g3', 'wait', 0, 1.34)] as [number, number],
    reads: [w('g3', 'wait', 0, -0.46), w('g3', 'remember', 0, 0.12)] as const,
  },
  compare: {
    zero: w('g4', 'zero'),
    compare: w('g4', 'compare'),
    mean: w('g4', 'mean'),
    active: w('g4', 'active'),
  },
  captions: [
    { at: at('g1'), text: 'gpio_get_level(pin) → 1 or 0' },
    { at: at('g2'), text: 'returns an int (a whole number), not a result code → nothing to check · ESP_ERROR_CHECK(1) would stop the program' },
    { at: at('g3'), text: 'a snapshot: the level at the moment of the call — no waiting, no memory' },
    { at: at('g4'), text: 'pull-up → pressed reads 0 → pressed = (gpio_get_level(BUTTON) == 0) · "active low"' },
  ] as Caption[],
};

// ── 8. demo: button → LED ─────────────────────────────────────────────────

/** the demo's presses: a few after the loop starts, then one 4 ms after a tick on "Press" (the
 *  LED follows 6 ms later), then two more */
function demoPresses(): [number, number][] {
  const run = w('d1', 'forever');
  const press = at('d3');
  const k = Math.ceil(((press - run) * 1000) / TICK_MS);
  const p = +(run + (k * TICK_MS) / 1000 + 0.004).toFixed(3);
  return [
    [run + 1.18, run + 2.38],
    [run + 7.28, run + 8.48],
    [run + 10.48, run + 10.98],
    [run + 11.88, run + 12.38],
    [p, p + 1.7],
    [press + 3.6, press + 4.4],
    [press + 8.2, press + 9.6],
  ];
}
export const DEMO = {
  preamble: ['#define LED    GPIO_NUM_2', '#define BUTTON GPIO_NUM_18', ''],
  lines: [
    'void app_main(void)',
    '{',
    '    gpio_reset_pin(LED);',
    '    gpio_set_direction(LED, GPIO_MODE_OUTPUT);',
    '    gpio_reset_pin(BUTTON);',
    '    gpio_set_direction(BUTTON, GPIO_MODE_INPUT);',
    '    gpio_set_pull_mode(BUTTON, GPIO_PULLUP_ONLY);',
    '',
    '    while (1) {',
    '        bool pressed = (gpio_get_level(BUTTON) == 0);',
    '        gpio_set_level(LED, pressed);',
    '        vTaskDelay(pdMS_TO_TICKS(10));',
    '    }',
    '}',
  ],
  idx: { led: [2, 3], btn: [4, 5, 6], read: 9, write: 10, delay: 11 },
  led: w('d1', 'LED'),
  button: w('d1', 'button'),
  run: w('d1', 'forever'), // the loop starts, in real time
  read: w('d1', 'read'),
  copy: w('d1', 'copy'),
  wait: w('d1', 'wait'),
  tick: w('d2', 'tick'),
  hundred: w('d2', 'times', 0, -0.6),
  free: w('d2', 'free'),
  polling: w('d2b', 'polling'),
  press: at('d3'),
  follows: w('d3', 'follows'),
  ten: w('d3', 'milliseconds', 0, -0.5),
  fifty: w('d3', 'milliseconds', 1, -0.6),
  instant: w('d3', 'instant'),
  /** when the finger is down (scene seconds) — the reads, the LED and the clicks all follow this */
  presses: demoPresses(),
  /** the first press after "Press" — its read is zoomed in the latency inset */
  zoomPress: 4,
  captions: [
    { at: at('d1'), text: 'read the button → copy it to the LED → wait one tick · forever' },
    { at: at('d2'), text: 'pdMS_TO_TICKS(10) = 1 tick → ~100 reads a second · the program sleeps in between' },
    { at: at('d2b'), text: 'polling = reading a pin again and again' },
    { at: at('d3'), text: 'the LED follows within ~10 ms — 50 ms already feels instant (Ganssle)' },
  ] as Caption[],
};

/** demo: the loop reads the pin at each tick from `run`; the LED shows the last read */
export function demoRead(t: number): { down: boolean; led: boolean; lastRead: number } {
  const down = downAt(DEMO.presses, t);
  if (t < DEMO.run) return { down, led: false, lastRead: -1 };
  const k = Math.floor(((t - DEMO.run) * 1000) / TICK_MS);
  const lastRead = DEMO.run + (k * TICK_MS) / 1000;
  return { down, led: downAt(DEMO.presses, lastRead), lastRead };
}

// ── 9. counting presses ───────────────────────────────────────────────────

/** what the count loop prints on one press (printf; lab variant 2 re-run in QEMU pending, see FACTS.md) */
export const LOG_PRESS = 'presses: 1';

export const COUNT = {
  code: [
    'int last = 1, presses = 0;',
    'while (1) {',
    '    int level = gpio_get_level(BUTTON);',
    '    if (last == 1 && level == 0) {',
    '        presses++;',
    '        printf("presses: %d\\n", presses);',
    '    }',
    '    last = level;',
    '    vTaskDelay(pdMS_TO_TICKS(10));',
    '}',
  ],
  views: { hold: at('e1'), edge: at('e2'), bounce: at('e3'), stats: at('e4'), grids: at('e5'), debounce: at('e6') },
  hold: {
    zeros: w('e1', 'Counting'),
    hold: w('e1', 'hold'),
    second: w('e1', 'second'),
    hundred: w('e1', 'zeros', 1, -0.6),
  },
  edge: {
    change: w('e2', 'change'),
    one: w('e2', '1'),
    zero: w('e2', '0'),
    remember: w('e2', 'remember'),
    falls: w('e2', 'drops'),
    print: w('e2', 'print'),
  },
  bounce: {
    zoom: w('e3', 'zoom'),
    bounces: w('e3', 'bounces'),
    hit: w('e3', 'hit'),
    apart: w('e3', 'apart'),
    again: w('e3', 'hit', 1),
  },
  stats: {
    ganssle: w('e4', 'timed', 0, -0.8),
    avg: w('e4', 'milliseconds', 0, -1.2),
    worst: w('e4', 'worst'),
    six: w('e4', 'six'),
  },
  grids: {
    fast: w('e5', 'million'),
    several: w('e5', 'several'),
    slow: w('e5', 'every'),
    inside: w('e5', 'most'),
    one: w('e5', 'gives', 0, -0.6),
  },
  debounce: {
    debouncer: w('e6', 'debouncer'),
    invisible: w('e6', 'invisible'),
    filter: w('e6', 'filter'),
    job: w('e6', 'job'),
    most: w('e6', 'Most'),
    bad: w('e6', 'bad'),
  },
  /** the bounce, in ms from first contact: [start, end] of each LOW stretch before it settles */
  bounceLows: [
    [0, 0.25],
    [0.45, 0.8],
    [1.0, 1.15],
    [1.35, 1.55],
    [1.62, 99],
  ] as [number, number][],
  captions: [
    { at: at('e1'), text: 'counting zeros counts "held down": 1 s × 100 reads = 100' },
    { at: at('e2'), text: 'a press is a change: last == 1 && level == 0 → count it, print it' },
    { at: at('e3'), text: 'zoomed in on the drop: the contacts bounce before they settle' },
    { at: at('e4'), text: 'Ganssle, 16 switches: ~1.6 ms bounce on average · 6.2 ms worst' },
    { at: at('e5'), text: 'reads 10 ms apart → at most one lands in the bounce → one press, one count' },
    { at: at('e6'), text: 'debouncer = what makes the bounce invisible · nothing in the ESP32 filters it → the 10 ms poll is yours' },
  ] as Caption[],
};

/** is the bouncing contact LOW (closed), `ms` after first contact? */
export const bounceLow = (ms: number) => COUNT.bounceLows.some(([a, b]) => ms >= a && ms < b);
/** falling edges seen by samples every `dtMs` from `offMs` over [fromMs, toMs] */
export function countFalls(dtMs: number, offMs: number, fromMs: number, toMs: number): number {
  let last = 1;
  let n = 0;
  for (let s = offMs; s <= toMs; s += dtMs) {
    if (s < fromMs) continue;
    const v = bounceLow(s) ? 0 : 1;
    if (last === 1 && v === 0) n++;
    last = v;
  }
  return n;
}

// ── 10. second knob: pull-up vs pull-down ─────────────────────────────────

export const PULLS = {
  views: { split: at('k1'), both: at('k3') },
  split: {
    flip: w('k1', 'flip'),
    vcc: w('k1', 'instead', 0, -1.2),
    down: w('k1', 'choose'),
    released: w('k2', 'released'),
    pressed: w('k2', 'pressed'),
    same: w('k2', 'same'),
    opposite: w('k2', 'opposite'),
    presses: [
      [w('k2', 'pressed', 0, -0.24), w('k2', 'pressed', 0, 1.06)],
      [w('k2', 'pressed', 0, 2.26), w('k2', 'pressed', 0, 3.46)],
    ] as [number, number][],
  },
  both: {
    never: w('k3', 'never'),
    split: w('k3', 'split'),
    v165: w('k3', 'volts', 0, -1.2),
    zone: w('k3', 'zone'),
  },
  captions: [
    { at: at('k1'), text: 'button to 3.3 V + GPIO_PULLDOWN_ONLY → released 0 · pressed 1 ("active high")' },
    { at: at('k3'), text: 'GPIO_PULLUP_PULLDOWN: 45 kΩ + 45 kΩ → ≈ 1.65 V → undefined ✗' },
  ] as Caption[],
};

// ── 11. payoff ─────────────────────────────────────────────────────────────

const PAY_LINE = w('x1', 'That');
export const PAYOFF = {
  input: w('x1', 'input'),
  pull: w('x1', 'pull'),
  level: w('x1', 'level'),
  line: PAY_LINE,
  recap: [
    { at: PAY_LINE + 1.14, k: 'gpio_set_direction(pin, GPIO_MODE_INPUT)', v: 'the pin listens' },
    { at: PAY_LINE + 1.49, k: 'gpio_set_pull_mode(pin, GPIO_PULLUP_ONLY)', v: 'a default level · 45 kΩ' },
    { at: PAY_LINE + 1.84, k: 'gpio_get_level(pin)', v: '0 or 1 · right now' },
    { at: PAY_LINE + 2.19, k: 'vTaskDelay(pdMS_TO_TICKS(10))', v: 'polling every tick · one press, one count' },
  ],
  next: w('x2', 'Next'),
};

// ── voiceover ─────────────────────────────────────────────────────────────

/** `text` is the script as written; `say` is what the TTS reads, if different (spellings for the
 *  cloned voice, as in the GPIO output video: "G P I O", "E S P OK", "app main"); `pause` the
 *  silence before it */
export type VoLine = { id: string; scene: InSceneId; at: number; text: string; say?: string; pause?: number };
export const VOICE = 'chatterbox:mair';
const L = (id: string, scene: InSceneId, text: string, o: { say?: string; pause?: number } = {}): VoLine => ({ id, scene, at: at(id), text, ...o });

export const VO: VoLine[] = [
  // 1 · problem: the want, what an input is, and the first try
  L('p1', 'problem', "Let's say you want your program to know when someone presses a button.", { pause: 0.8 }),
  L('p1b', 'problem', 'In the GPIO output video, your code drove a pin: it pushed the wire high or low.', { say: 'In the G P I O output video, your code drove a pin: it pushed the wire high or low.', pause: 0.8 }),
  L('p1c', 'problem', 'This time, the pin listens instead: your code reads it, and gets back its level, high or low. A pin that listens is called an input.', { pause: 0.9 }),
  L('p2', 'problem', 'The obvious first try is to wire the button from a pin to ground, and read the pin. Press the button, and the pin is tied to zero volts, so your code reads zero.', { pause: 0.6 }),
  L('p3', 'problem', 'But when you let go, the pin is connected to nothing at all. It floats. It might read one, it might read zero, and it can change on its own.', { pause: 0.7 }),
  L('p4', 'problem', 'So how do you give a pin a level when nothing is driving it?', { pause: 0.8 }),
  // 2 · answer: the real-world example first, then the resistor on the same picture
  L('a0', 'answer', 'Think of a lever held up by a weak spring. Left alone, it rests up. Push it down, and your hand easily beats the spring. Let go, and the spring lifts it back up.', { pause: 0.6 }),
  L('a1', 'answer', 'The fix works the same way. A weak resistor, one that lets only a trickle of current through, connects the pin to three point three volts. It holds the pin high, as long as nothing stronger is in charge.', { pause: 0.9 }),
  L('a2', 'answer', 'When you press the button, its direct path to ground is far stronger than the resistor, so the button wins, and the pin drops to zero.', { pause: 0.6 }),
  L('a3', 'answer', 'So released reads one, and pressed reads zero. That weak resistor is called a pull-up, because it pulls the pin up to high.', { say: 'So released reads one, and pressed reads zero. That weak resistor is called a pull up, because it pulls the pin up to high.', pause: 0.6 }),
  // 3 · circuit
  L('c1', 'circuit', "On the breadboard, one leg of the button goes to GPIO 18, and the other leg goes to ground. You don't need a resistor, because the ESP32 has the pull-up built in.", { say: "On the breadboard, one leg of the button goes to G P I O eighteen, and the other leg goes to ground. You don't need a resistor, because the ESP32 has the pull up built in." }),
  L('c2', 'circuit', "So why GPIO 18? It isn't a strapping pin, one the chip reads at reset to decide how to start up. It isn't wired to the flash chip, where your program is stored. And it has a pull-up built in, which GPIO 34 to 39 don't have.", { say: "So why G P I O eighteen? It isn't a strapping pin, one the chip reads at reset to decide how to start up. It isn't wired to the flash chip, where your program is stored. And it has a pull up built in, which G P I O thirty-four to thirty-nine don't have.", pause: 0.8 }),
  L('c3', 'circuit', "The chip's datasheet, its official spec sheet, guarantees that the pin reads one above two point four seven five volts, and zero below zero point eight two five volts. In between, it promises nothing, and that's exactly where a floating pin lives.", { pause: 0.8 }),
  // 4 · reset
  L('r1', 'reset', "In app_main, you start the same way as for an output: gpio_reset_pin, with the button's pin.", { say: "In app main, you start the same way as for an output: G P I O reset pin, with the button's pin." }),
  L('r2', 'reset', 'It puts the pin in a known state: a plain GPIO, with its output, the driving side, off, and, to save power, a weak pull-up on. But the input, the listening side, is switched off too.', { say: 'It puts the pin in a known state: a plain G P I O, with its output, the driving side, off, and, to save power, a weak pull up on. But the input, the listening side, is switched off too.', pause: 0.6 }),
  L('r3', 'reset', "So right now, the pin can't be read at all. gpio_get_level returns zero, whatever the button does.", { say: "So right now, the pin can't be read at all. G P I O get level returns zero, whatever the button does.", pause: 0.6 }),
  // 5 · direction
  L('s1', 'direction', 'Next, gpio_set_direction makes it an input. It takes two arguments: the pin, and the mode, which is what the pin does.', { say: 'Next, G P I O set direction makes it an input. It takes two arguments: the pin, and the mode, which is what the pin does.' }),
  L('s2', 'direction', "GPIO_MODE_INPUT switches the pin's input on, and leaves its output off. The pin listens to its wire, and never drives it.", { say: "G P I O mode input switches the pin's input on, and leaves its output off. The pin listens to its wire, and never drives it.", pause: 0.7 }),
  L('s3', 'direction', 'If you forget this line, gpio_get_level always returns zero. With a button to ground, zero means pressed, so your program thinks the button is held down forever.', { say: 'If you forget this line, G P I O get level always returns zero. With a button to ground, zero means pressed, so your program thinks the button is held down forever.', pause: 0.7 }),
  L('s4', 'direction', 'Input mode works on every GPIO, even thirty-four to thirty-nine. The error you saw on pin thirty-four in the GPIO output video only applies to outputs: those pins can listen, but they can\'t drive.', { say: 'Input mode works on every G P I O, even thirty-four to thirty-nine. The error you saw on pin thirty-four in the G P I O output video only applies to outputs: those pins can listen, but they can\'t drive.', pause: 0.7 }),
  // 6 · pull
  L('u1', 'pull', "Then gpio_set_pull_mode chooses the pin's default level: the level it rests at when nothing else is driving it. Again, it takes two arguments: the pin, and the pull.", { say: "Then G P I O set pull mode chooses the pin's default level: the level it rests at when nothing else is driving it. Again, it takes two arguments: the pin, and the pull." }),
  L('u2', 'pull', 'There are four choices: up only, down only, both at once, or none, which leaves the pin floating. GPIO_PULLUP_ONLY connects the built-in resistor to three point three volts, and disconnects the one to ground.', { say: 'There are four choices: up only, down only, both at once, or none, which leaves the pin floating. G P I O pull up only connects the built-in resistor to three point three volts, and disconnects the one to ground.', pause: 0.7 }),
  L('u3', 'pull', "That resistor is about forty-five kilohms, that's forty-five thousand ohms. When you press the button, about seventy-three microamps flow through it.", { say: "That resistor is about forty-five kilo-ohms, that's forty-five thousand ohms. When you press the button, about seventy-three microamps flow through it.", pause: 0.7 }),
  L('u3b', 'pull', 'A microamp is a millionth of an amp, so that is about eighty times less than the LED took, which is tiny, and harmless.', { pause: 0.4 }),
  L('u4', 'pull', 'gpio_reset_pin had already turned the pull-up on, but only as a side effect. Say it in your code, so the next person who reads it knows the button needs it.', { say: 'G P I O reset pin had already turned the pull up on, but only as a side effect. Say it in your code, so the next person who reads it knows the button needs it.', pause: 0.7 }),
  L('u5', 'pull', "On GPIO 34, there's no resistor to connect. The call prints an error in the log, but then returns ESP_OK anyway, so ESP_ERROR_CHECK won't catch it. Pins like that need a resistor on the board.", { say: "On G P I O thirty-four, there's no resistor to connect. The call prints an error in the log, but then returns E S P OK anyway, so E S P error check won't catch it. Pins like that need a resistor on the board.", pause: 0.8 }),
  // 7 · read
  L('g1', 'read', 'Now you can read it. gpio_get_level takes the pin, and returns its level: one or zero.', { say: 'Now you can read it. G P I O get level takes the pin, and returns its level: one or zero.' }),
  L('g2', 'read', "Notice what it returns: a plain int, a whole number, not a result code like ESP_OK. There's no error to check, so don't wrap it in ESP_ERROR_CHECK, where a one would look like a failure.", { say: "Notice what it returns: a plain int, a whole number, not a result code like E S P OK. There's no error to check, so don't wrap it in E S P error check, where a one would look like a failure.", pause: 0.7 }),
  L('g3', 'read', "The value is a snapshot: the level at the moment you ask. It doesn't wait for a press, and it doesn't remember one.", { pause: 0.7 }),
  L('g4', 'read', 'And with a pull-up, pressed reads zero. So compare the level with zero, and you get the answer you mean. This is called active low: zero means pressed.', { say: 'And with a pull up, pressed reads zero. So compare the level with zero, and you get the answer you mean. This is called active low: zero means pressed.', pause: 0.6 }),
  // 8 · demo
  L('d1', 'demo', 'Now put it all together. Set up the LED and the button. Then, forever: read the button, copy its state to the LED, and wait one tick.'),
  L('d2', 'demo', 'Ten milliseconds is one tick, which is the shortest wait there is. So the loop reads the button about a hundred times a second, and in between, your program sleeps, which leaves the processor free.', { pause: 0.7 }),
  L('d2b', 'demo', 'Reading a pin again and again like this is called polling.', { pause: 0.5 }),
  L('d3', 'demo', "Press the button, and the LED follows within ten milliseconds. In one engineer's test, a delay of fifty milliseconds already felt instant.", { pause: 0.7 }),
  // 9 · count
  L('e1', 'count', "Now let's count presses. Counting zeros doesn't work: if you hold the button for one second, that's a hundred zeros."),
  L('e2', 'count', 'A press is a change: one, then zero. So remember the last level, count a press only when the level drops from one to zero, and print the count.', { pause: 0.7 }),
  L('e3', 'count', "But zoom in on that drop, and you'll see that a real switch bounces. The metal contacts hit, spring apart, and hit again.", { pause: 0.7 }),
  L('e4', 'count', 'The same engineer timed real switches. On average, they bounced for about one and a half milliseconds, and the worst one for six.', { pause: 0.6 }),
  L('e5', 'count', 'If you read the pin a million times a second, one press can count as several. If you read it every ten milliseconds, at most one reading lands inside the bounce, so one press gives one count.', { pause: 0.7 }),
  L('e6', 'count', "That one-tick delay is your debouncer: it is what makes the bounce invisible. The ESP32 has nothing built in to filter this out, so it's your code's job. Most switches settle well within ten milliseconds, but a bad one can bounce for longer.", { pause: 0.7 }),
  // 10 · pulls
  L('k1', 'pulls', 'You can also flip the whole thing around. Wire the button to three point three volts instead, and choose GPIO_PULLDOWN_ONLY.', { say: 'You can also flip the whole thing around. Wire the button to three point three volts instead, and choose G P I O pull down only.' }),
  L('k2', 'pulls', "Now released reads zero, and pressed reads one. It's the same resistor and the same tiny current, but with the opposite meaning: active high.", { pause: 0.6 }),
  L('k3', 'pulls', "Just never turn on both. Two equal resistors split the voltage in half, to about one point six five volts, right in the zone the datasheet doesn't promise.", { pause: 0.8 }),
  // 11 · payoff
  L('x1', 'payoff', "So: make the pin an input, give it a pull, and read its level. That's a GPIO input.", { say: "So, make the pin an input, give it a pull, and read its level. That's a G P I O input." }),
  L('x2', 'payoff', 'Next up: Core skills.', { say: 'Next up: core skills.', pause: 1.2 }),
];
