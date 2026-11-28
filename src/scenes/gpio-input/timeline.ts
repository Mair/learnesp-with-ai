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
 * output (./lab); so is the count scene's `presses: 1` (variant 2, printf).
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
export const VO_AT: Record<string, number> = {"p1":0.8,"p1b":4.52,"p1c":10.6,"p2":20.54,"p3":31.54,"p4":41.28,"a0":0.6,"a1":11.9,"a2":23.66,"a3":31.82,"c1":0.5,"c2":12.52,"c3":29.84,"r1":0.5,"r2":7.52,"r3":23.02,"s1":0.5,"s2":9.32,"s3":18.24,"s4":28.16,"u1":0.5,"u2":11.04,"u3":26.18,"u3b":36.66,"u4":44.9,"u5":55.86,"g1":0.5,"g2":6.9,"g3":19.04,"g4":26,"d1":0.5,"d2":9.32,"d2b":20.56,"d3":23.96,"e1":0.5,"e2":7.6,"e3":17.04,"e4":24.8,"e5":33.24,"e6":45.04,"k1":0.5,"k2":8.7,"k3":18.26,"x1":0.5,"x2":8.74};
export const SCENE_DUR: Record<string, number> = {"problem":46.86,"answer":41.9,"circuit":46.58,"reset":32.44,"direction":43.98,"pull":71.98,"read":37.14,"demo":35.96,"count":61.76,"pulls":30.08,"payoff":15.66};
export const VO_WORDS: Record<string, [string, number][]> = {
  p1: [["Let's",0],["say",0.34],["you",0.46],["want",0.58],["your",0.72],["program",0.9],["to",1.22],["know",1.44],["when",1.62],["someone",1.86],["presses",2.14],["a",2.5],["button.",2.7]],
  p1b: [["In",0],["the",0.16],["GPIO",0.3],["output",0.74],["video,",1.26],["your",1.98],["code",2.12],["drove",2.44],["a",2.64],["pin.",2.86],["It",3.52],["pushed",3.54],["the",3.84],["wire",4.02],["high",4.26],["or",4.64],["low.",4.88]],
  p1c: [["This",0],["time",0.28],["the",0.6],["pin",0.84],["listens",1.04],["instead.",1.42],["Your",2.5],["code",2.62],["reads",2.94],["it",3.22],["and",3.48],["gets",3.74],["back",3.94],["its",4.16],["level,",4.38],["high",5.18],["or",5.4],["low.",5.7],["A",7.1],["pin",7.24],["that",7.48],["listens",7.64],["is",8],["called",8.34],["an",8.68],["input.",9]],
  p2: [["The",0],["obvious",0.16],["first",0.44],["try",0.78],["is",1.08],["to",1.28],["wire",1.44],["the",1.7],["button",1.9],["from",2.14],["a",2.34],["pin",2.58],["to",2.8],["ground",3.24],["and",3.64],["read",4.12],["the",4.32],["pin.",4.52],["Press",5.2],["the",5.36],["button,",5.56],["and",6.1],["the",6.4],["pin",6.52],["is",6.66],["tied",6.82],["to",7.16],["zero",7.6],["volts,",8.02],["so",8.76],["your",8.96],["code",9.12],["reads",9.42],["zero.",9.84]],
  p3: [["But",0],["when",0.18],["you",0.38],["let",0.5],["go,",0.64],["the",1.38],["pen",1.52],["is",1.66],["connected",1.86],["to",2.28],["nothing",2.52],["at",2.86],["all.",3.04],["It",3.78],["floats,",3.82],["it",4.96],["might",5.04],["read",5.22],["1,",5.46],["it",6.18],["might",6.24],["read",6.48],["0,",6.72],["and",7.66],["it",7.76],["can",7.86],["change",8.02],["on",8.4],["its",8.58],["own.",8.72]],
  p4: [["So",0],["how",0.2],["do",0.34],["you",0.44],["give",0.52],["a",0.7],["pin",0.86],["a",1.02],["level",1.24],["when",1.52],["nothing",1.94],["is",2.24],["driving",2.44],["it?",2.74]],
  a0: [["Think",0],["of",0.24],["a",0.38],["lever",0.54],["held",0.7],["up",0.96],["by",1.22],["a",1.46],["weak",1.64],["spring.",1.78],["Left",2.78],["alone,",2.92],["it",3.58],["rests",3.64],["up.",3.94],["Push",4.9],["it",5.06],["down",5.24],["and",5.48],["your",5.72],["hand",5.9],["easily",6.14],["beats",6.62],["the",6.92],["spring.",7.12],["Let",8.22],["go",8.36],["and",8.68],["the",9.22],["spring",9.36],["lifts",9.62],["it",9.88],["back",10.04],["up.",10.2]],
  a1: [["The",0],["fix",0.2],["works",0.38],["the",0.66],["same",0.88],["way.",1.14],["A",1.84],["weak",1.96],["resistor,",2.16],["one",2.82],["that",2.92],["lets",3.1],["only",3.32],["a",3.62],["trickle",3.78],["of",4.02],["current",4.26],["through,",4.5],["connects",5.14],["the",5.38],["pin",5.6],["to",5.74],["3",5.94],[".3",6.18],["volts.",6.64],["It",7.44],["holds",7.64],["the",7.96],["pin",8.14],["high",8.3],["as",8.66],["long",9.18],["as",9.42],["nothing",9.64],["stronger",9.96],["is",10.44],["in",10.64],["charge.",10.86]],
  a2: [["When",0],["you",0.18],["press",0.3],["the",0.56],["button,",0.76],["its",1.44],["direct",1.56],["path",2],["to",2.34],["ground",2.58],["is",2.86],["far",3.08],["stronger",3.36],["than",3.74],["the",3.92],["resistor,",4.08],["so",5],["the",5.16],["button",5.34],["wins",5.58],["and",5.92],["the",6.34],["pin",6.46],["drops",6.7],["to",7.02],["zero.",7.24]],
  a3: [["So",0],["released",0.22],["reads",0.56],["1",0.88],["and",1.18],["pressed",1.56],["read",1.88],["0.",2.14],["That",3.5],["weak",3.82],["resistor",4.08],["is",4.46],["called",4.76],["a",5.08],["pull",5.28],["-up",5.5],["because",5.7],["it",6.16],["pulls",6.32],["the",6.66],["pin",6.86],["up",7.04],["to",7.2],["high.",7.36]],
  c1: [["On",0],["the",0.2],["breadboard,",0.34],["one",1.28],["leg",1.44],["of",1.7],["the",1.86],["button",2],["goes",2.24],["to",2.56],["GPIO",2.8],["18",3.48],["and",4.28],["the",4.9],["other",5.04],["leg",5.24],["goes",5.46],["to",5.7],["ground.",5.88],["You",6.72],["don't",6.84],["need",7.12],["a",7.3],["resistor",7.46],["because",7.88],["the",8.54],["ESP32",8.76],["has",9.82],["the",10.24],["pull",10.42],["-up",10.6],["built",10.8],["-in.",11]],
  c2: [["So",0],["why",0.24],["GPIO",0.5],["18?",1.16],["It",2.36],["isn't",2.58],["a",2.82],["strapping",2.98],["pin,",3.34],["one",3.94],["the",4.06],["chip",4.24],["reads,",4.42],["at",5.3],["reset",5.42],["to",5.78],["the",6.02],["side",6.22],["have",6.38],["a",6.52],["startup.",6.68],["It",7.58],["isn't",7.74],["wired",8.02],["to",8.26],["the",8.48],["flash",8.62],["chip,",8.82],["where",9.58],["your",9.72],["program",9.88],["is",10.24],["stored.",10.44],["And",11.34],["it",11.54],["has",11.64],["a",11.82],["pull",12],["-up",12.16],["built",12.36],["in,",12.6],["which",13.42],["GPIO",13.66],["34",14.18],["to",14.84],["39",15.08],["don't",15.58],["have.",16.24]],
  c3: [["The",0],["chip's",0.2],["datasheet,",0.6],["its",1.38],["official",1.46],["spec",1.86],["sheet,",2.14],["guarantees",2.84],["that",3.22],["the",3.48],["pin",3.62],["reads",3.76],["1",4.02],["above",4.3],["2",4.88],[".475",5.18],["volts",6.16],["and",6.62],["0",7.28],["below",7.58],["0",7.82],[".825",8.18],["volts.",9.12],["In",10.28],["between,",10.52],["it",11.1],["promises",11.2],["nothing",11.56],["and",11.96],["that's",12.44],["exactly",12.8],["where",13.28],["a",13.58],["floating",13.78],["pin",14.08],["lives.",14.42]],
  r1: [["In",0],["AppMain,",0.24],["you",0.86],["start",0.94],["the",1.14],["same",1.3],["way",1.54],["as",1.76],["for",1.96],["an",2.18],["output",2.38],["GPIO",2.82],["reset",3.98],["pin",4.64],["with",5.02],["the",5.56],["buttons",5.72],["pin.",6.04]],
  r2: [["It",0],["puts",0.18],["the",0.42],["pin",0.64],["in",0.8],["a",1.04],["known",1.18],["state,",1.42],["a",2.42],["plain",2.6],["GPIO",2.88],["with",3.6],["its",4.38],["output,",4.56],["the",5.4],["driving",5.48],["side,",5.78],["off",6.7],["and,",6.94],["to",7.86],["save",7.98],["power,",8.32],["a",9.26],["weak",9.4],["pull",9.64],["-up",9.98],["on.",10.12],["But",11],["the",11.22],["input,",11.4],["the",12.28],["listening",12.42],["side,",12.72],["is",13.64],["switched",13.76],["off",14.2],["too.",14.44]],
  r3: [["So",0],["right",0.2],["now",0.36],["the",0.66],["pin",0.86],["can't",1.06],["be",1.4],["read",1.54],["at",1.74],["all.",1.92],["GPIO",2.96],["get",3.6],["level",4.58],["return",4.96],["0,",5.42],["whatever",6.32],["the",6.56],["button",6.78],["does.",7]],
  s1: [["Next,",0],["GPIO",0.86],["Set",1.36],["Direction",1.84],["makes",2.3],["it",2.98],["an",3.12],["input.",3.26],["It",3.98],["takes",4.14],["two",4.34],["arguments,",4.6],["the",5.46],["pin",5.6],["and",5.82],["the",6.34],["mode,",6.5],["which",7],["is",7.2],["what",7.3],["the",7.44],["pin",7.6],["does.",7.78]],
  s2: [["GPIO",0],["mode",0.6],["input",1.22],["switches",1.7],["the",2.06],["pin's",2.28],["input",2.6],["on",2.8],["and",3.06],["leaves",3.46],["its",3.7],["output",3.92],["off.",4.2],["The",5.34],["pin",5.54],["listens",5.72],["to",6.02],["its",6.28],["wire",6.4],["and",6.76],["never",7.26],["dries",7.6],["it.",8]],
  s3: [["If",0],["you",0.22],["forget",0.32],["this",0.58],["line,",0.76],["GPIO",1.32],["GetLevel",1.84],["always",2.66],["returns",3.06],["zero.",3.48],["With",4.22],["a",4.38],["button",4.52],["to",4.72],["ground,",4.88],["zero",5.34],["means",5.54],["pressed,",5.82],["so",6.52],["your",6.74],["program",6.88],["thinks",7.3],["the",7.68],["button",7.92],["is",8.14],["held",8.36],["down",8.62],["forever.",8.88]],
  s4: [["Input",0],["mode",0.36],["works",0.62],["on",1],["every",1.26],["GPIO,",1.52],["even",3.18],["34",3.38],["to",3.88],["39.",4.06],["The",5.18],["error",5.44],["you",5.68],["saw",5.88],["on",6.14],["pin",6.34],["34",6.58],["in",7.08],["the",7.46],["GPIO",7.6],["output",8.12],["video",8.7],["only",9.1],["applies",9.8],["to",10.26],["outputs.",10.5],["Those",11.44],["pins",11.68],["can",12.04],["listen,",12.3],["but",12.96],["they",13.06],["can't",13.2],["drive.",13.5]],
  u1: [["Then",0],["GPIO",0.28],["set",0.78],["pull",1.22],["mode",1.48],["chooses",1.7],["the",2.1],["pin's",2.36],["default",2.7],["level,",2.96],["the",3.88],["little",4.04],["it",4.24],["rests",4.38],["at",4.7],["when",4.98],["nothing",5.2],["else",5.54],["is",5.74],["driving",5.9],["it.",6.2],["Again,",7.1],["it",7.74],["takes",7.86],["two",8.04],["arguments,",8.28],["the",8.88],["pin",8.94],["and",9.16],["the",9.48],["pull.",9.62]],
  u2: [["There",0],["are",0.18],["four",0.32],["choices,",0.48],["up",1.58],["only,",1.74],["down",2.62],["only,",2.9],["both",4],["at",4.08],["once,",4.28],["or",4.98],["none,",5.06],["which",5.86],["leaves",6.06],["the",6.32],["pin",6.56],["floating.",6.76],["GPIO",8.64],["pull",9.2],["-up",9.76],["only",9.9],["connects",10.2],["the",10.58],["built",10.76],["-in",10.96],["resistor",11.12],["to",11.5],["3",11.74],[".3V,",11.94],["and",13.02],["disconnects",13.24],["the",13.8],["one",13.88],["to",14],["ground.",14.16]],
  u3: [["That",0],["resistor",0.24],["is",0.72],["about",1.04],["45",1.36],["kiloohms.",2.26],["That's",3.52],["45",3.88],[",000",4.34],["ohms.",5.28],["When",6.24],["you",6.42],["press",6.54],["the",6.76],["button,",6.94],["about",7.94],["73",8.06],["microamps",8.72],["flow",9.32],["through",9.62],["it.",9.86]],
  u3b: [["A",0],["microamp",0.24],["is",0.92],["a",1.16],["millionth",1.36],["of",1.84],["an",1.88],["amp,",2.06],["so",2.72],["that",2.76],["is",2.86],["about",3],["80",3.26],["times",3.62],["less",3.98],["than",4.32],["the",4.54],["LED",4.68],["took,",4.98],["which",5.68],["is",5.78],["tiny",5.92],["and",6.36],["harmless.",6.98]],
  u4: [["GPIO",0.54],["reset",1.06],["pin",1.58],["had",2.02],["already",2.56],["turned",2.96],["the",3.3],["pull",3.44],["-up",3.62],["on",3.8],["but",4.04],["only",4.34],["as",4.7],["a",4.94],["side",5.12],["effect.",5.28],["Say",6.2],["it",6.26],["in",6.38],["your",6.48],["code",6.64],["so",6.92],["the",7.3],["next",7.46],["person",7.64],["who",8.02],["reads",8.2],["it",8.42],["knows",8.72],["the",9.08],["button",9.34],["needs",9.6],["it.",9.94]],
  u5: [["On",0],["GPIO34",0.24],["there's",1.58],["no",2.48],["resistor",2.7],["to",3.08],["connect.",3.32],["The",4.3],["core",4.42],["prints",4.68],["an",5.02],["error",5.2],["in",5.44],["the",5.62],["log",5.8],["but",6.04],["then",6.68],["returns",6.88],["ESP",7.32],["OK",7.88],["anyway",8.3],["so",8.9],["ESP",9.5],["error",9.98],["check",10.26],["won't",10.56],["catch",11.04],["it.",11.24],["Pins",12.14],["like",12.34],["that",12.54],["need",12.8],["a",13.02],["resistor",13.18],["on",13.5],["the",13.76],["board.",13.88]],
  g1: [["Now",0],["you",0.18],["can",0.36],["read",0.52],["it.",0.7],["G",1.32],["P",1.44],["I",1.78],["O.",2.06],["Get",2.74],["little",2.82],["takes",3.06],["the",3.4],["pin",3.58],["and",3.82],["returns",4.28],["its",4.66],["level",4.86],["1",5.14],["to",5.36],["0.",5.48]],
  g2: [["Notice",0],["what",0.34],["if",0.52],["returns",0.64],["a",1.1],["plain",1.48],["int,",1.72],["a",2.4],["whole",2.52],["number,",2.68],["not",3.24],["a",3.4],["result",3.6],["code",3.9],["like",4.2],["ESP",4.46],["OK.",4.94],["There's",5.9],["no",6.18],["error",6.34],["to",6.62],["check,",6.8],["so",7.4],["don't",7.5],["wrap",7.8],["it",7.96],["in",8.1],["ESP",8.22],["error",8.66],["check,",8.98],["where",9.62],["a",9.88],["1",10.02],["would",10.28],["look",10.56],["like",10.74],["a",10.94],["failure.",11.18]],
  g3: [["The",0],["value",0.2],["is",0.5],["a",0.72],["snapshot,",0.86],["the",1.76],["level",1.86],["at",2.08],["the",2.26],["moment",2.4],["you",2.68],["ask.",2.86],["It",3.56],["doesn't",3.8],["wait",4.12],["for",4.28],["a",4.46],["press",4.66],["and",4.9],["it",5.4],["doesn't",5.54],["remember",5.86],["one.",6.14]],
  g4: [["And",0],["with",0.18],["a",0.32],["pull",0.46],["up,",0.62],["pressed",1.3],["reads",1.44],["zero,",1.7],["so",2.52],["compare",2.64],["the",2.94],["level",3.1],["with",3.24],["zero",3.44],["and",3.78],["you",4.1],["get",4.22],["the",4.36],["answer",4.6],["you",4.86],["mean.",5.06],["This",6.24],["is",6.38],["called",6.56],["active",6.78],["low.",7.26],["Zero",8.24],["means",8.44],["pressed.",8.76]],
  d1: [["Now",0],["put",0.18],["it",0.36],["all",0.48],["together.",0.62],["Set",1.32],["up",1.46],["the",1.62],["LED",1.76],["and",2.14],["the",2.52],["button,",2.66],["then",3.22],["forever",3.64],["read",4.18],["the",4.8],["button,",4.98],["copy",5.52],["its",5.72],["state",5.92],["to",6.16],["the",6.34],["LED",6.44],["and",6.78],["wait",7.24],["one",7.48],["tick.",7.78]],
  d2: [["10",0],["milliseconds",0.26],["is",0.72],["one",1.1],["tick,",1.3],["which",1.94],["is",2.06],["the",2.18],["shortest",2.34],["wait",2.6],["there",2.82],["is,",3.02],["so",3.84],["the",4.06],["loop",4.24],["reads",4.42],["the",4.68],["button",4.88],["about",5.16],["a",5.52],["hundred",5.64],["times",5.9],["a",6.2],["second,",6.36],["and",6.96],["in",7.22],["between",7.36],["your",7.68],["program",8.16],["sleeps,",8.52],["which",9.34],["leaves",9.58],["the",9.86],["processor",10.06],["free.",10.42]],
  d2b: [["Reading",0],["a",0.28],["pin",0.46],["again",0.6],["and",0.86],["again",0.98],["like",1.24],["this",1.4],["is",1.7],["called",1.98],["polling.",2.28]],
  d3: [["Press",0],["the",0.22],["button",0.42],["and",0.66],["the",1.14],["LED",1.26],["follows",1.52],["within",1.98],["10",2.28],["milliseconds.",2.74],["In",3.92],["one",4.04],["engineer's",4.24],["test,",4.76],["a",5.42],["delay",5.46],["of",5.7],["50",5.92],["milliseconds",6.34],["already",6.86],["felt",7.22],["instant.",7.56]],
  e1: [["Now",0],["let's",0.22],["count",0.48],["presses.",0.66],["Counting",1.74],["zeros",2.16],["doesn't",2.54],["work",2.96],["if",3.14],["you",3.56],["hold",3.68],["the",3.88],["button",4.04],["for",4.24],["one",4.5],["second,",4.7],["that's",5.44],["a",5.66],["hundred",5.68],["zeros.",5.92]],
  e2: [["A",0],["press",0.22],["is",0.48],["a",0.74],["change,",0.96],["1",1.68],["then",1.82],["0.",2.1],["So",3.06],["remember",3.16],["the",3.48],["last",3.66],["level?",3.94],["Count",4.58],["a",4.72],["press,",4.9],["only",5.46],["when",5.72],["the",5.88],["level",6],["drops",6.18],["from",6.5],["1",6.74],["to",6.92],["0,",7.1],["and",7.84],["print",7.94],["the",8.24],["count.",8.44]],
  e3: [["But",0],["zoom",0.2],["in",0.56],["on",0.76],["that",0.9],["drop",1.04],["and",1.36],["you'll",1.84],["see",2.08],["that",2.2],["a",2.36],["real",2.52],["switch",2.76],["bounces.",3.14],["The",4.08],["metal",4.16],["contacts",4.44],["hit,",4.94],["spring",5.58],["apart,",5.82],["and",6.6],["hit",6.64],["again.",6.8]],
  e4: [["The",0],["same",0.2],["engineer",0.46],["timed",0.88],["real",1.3],["switches.",1.64],["On",2.54],["average,",2.68],["they",3.52],["bounced",3.58],["for",3.96],["about",4.22],["1",4.46],[".5",4.68],["milliseconds,",5.02],["and",6.14],["the",6.34],["worst",6.5],["one",6.7],["for",7.04],["6.",7.44]],
  e5: [["If",0],["you",0.2],["read",0.38],["the",0.6],["pin",0.74],["a",0.94],["million",1.22],["times",1.44],["a",1.82],["second,",2],["one",2.78],["press",2.9],["can",3.2],["count",3.44],["as",3.76],["several.",3.9],["If",4.74],["you",4.94],["read",5.1],["it",5.3],["every",5.5],["10",5.78],["milliseconds,",6.08],["at",7.04],["most",7.08],["one",7.38],["reading",7.66],["lands",7.92],["inside",8.24],["the",8.66],["bounce,",8.86],["so",9.46],["one",9.68],["press",9.92],["gives",10.2],["one",10.5],["count.",10.76]],
  e6: [["That",0],["one",0.3],["tick",0.54],["delay",0.82],["is",1.22],["your",1.7],["debouncer.",1.92],["It",2.66],["is",2.68],["what",2.8],["makes",2.98],["the",3.28],["bounce",3.46],["invisible.",3.7],["The",4.9],["ESP32",4.98],["has",5.9],["nothing",6.28],["built",6.72],["in",7.02],["to",7.3],["filter",7.44],["this",7.74],["out,",7.94],["so",8.48],["it's",8.7],["your",8.88],["code's",9.02],["job.",9.46],["Most",10.1],["switches",10.3],["settle",10.68],["well",10.96],["within",11.24],["10",11.54],["milliseconds,",11.86],["but",12.68],["a",12.9],["bad",13],["one",13.2],["can",13.38],["bounce",13.56],["for",13.88],["longer.",14.04]],
  k1: [["You",0],["can",0.14],["also",0.28],["flip",0.52],["the",0.8],["whole",0.98],["thing",1.16],["around.",1.38],["Wire",2.28],["the",2.58],["button",2.72],["to",2.92],["3",3.1],[".3",3.4],["volts",3.8],["instead",4.1],["and",4.62],["choose",5.16],["GPIO,",5.44],["pull",6.78],["down",6.92],["only.",7.18]],
  k2: [["Now",0],["released",0.24],["reads",0.64],["0,",1.02],["and",2.02],["pressed",2.1],["reads",2.46],["1.",2.86],["It's",3.72],["the",4],["same",4.1],["resistor",4.34],["and",4.78],["the",5.04],["same",5.2],["tiny",5.4],["current,",5.76],["but",6.4],["with",6.56],["the",6.74],["opposite",6.94],["meaning,",7.24],["active",8.04],["high.",8.3]],
  k3: [["Just",0],["never",0.26],["turn",0.54],["on",0.92],["both.",1.1],["Two",2.1],["equal",2.24],["resistors",2.66],["split",3.28],["the",3.6],["voltage",3.76],["in",4.06],["half",4.3],["to",4.64],["about",5.18],["1",5.46],[".65",5.8],["volts,",6.62],["right",7.4],["in",7.66],["the",7.94],["zone",8.1],["the",8.32],["datasheet",8.58],["doesn't",9.12],["promise.",9.58]],
  x1: [["So,",0],["make",0.92],["the",1.02],["pinion",1.2],["input,",1.5],["give",2.4],["it",2.52],["a",2.64],["pull,",2.82],["and",3.5],["read",3.56],["its",3.86],["level.",4.12],["That's",5.02],["a",5.48],["GPIO",5.48],["input.",6.26]],
  x2: [["Next",0],["up,",0.28],["Core",1],["Skills.",1.12]],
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
