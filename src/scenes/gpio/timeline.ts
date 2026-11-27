/**
 * GPIO — the timeline. Single source of truth for picture AND sound.
 * PURE ESP-IDF: app_main, driver/gpio.h, vTaskDelay(pdMS_TO_TICKS(ms)). No Arduino.
 *
 *   problem → answer → circuit → gpio_reset_pin → gpio_set_direction
 *     → gpio_set_level → blink → vTaskDelay → second knob (current) → payoff
 *
 * Every time below is SCENE-RELATIVE (seconds from that scene's start), so a
 * scene can be lengthened without touching any other. The audio generator
 * converts to absolute time with `sceneStart()`.
 *
 * v4 (review pass, 28 Nov 2026): every term defined with a picture, no under-the-hood
 * views (driver source, mode bits, registers are gone), the answer shown on the problem's
 * own picture, no promises about the course, "Next up: GPIO input", numbered render
 * (NUMBER = 1), narrated by the author's cloned voice. Every cue is `w(line, word)` from
 * the generated block below (`node scripts/vo-plan.ts gpio`), so a wording change re-times
 * the picture. The log lines on screen are real QEMU output (./lab).
 *
 * Import-free on purpose (type-only imports are erased): Node runs it as-is.
 *
 *   node scripts/vo-plan.ts gpio   # re-time from the voice
 *   npm run gpio:audio             # regenerate soundtrack
 *   npm run gpio                   # audio + render
 *
 * Every claim on screen or in the VO is sourced in ./FACTS.md.
 */
import type { Caption } from '../../components/pwm';

export const FPS = 30;
export const SECTION = '1-basic-gpio';
/** Position in its module (intro = 0); prefixes the files in out/<section>/. */
export const NUMBER = 1;

// ── generated: VO plan (node scripts/vo-plan.ts gpio) — do not edit by hand ──
export const VO_AT: Record<string, number> = {"p1":0.6,"p2":5.32,"p2b":16.68,"p3":23.84,"p3b":36.62,"p4":40.44,"p4b":49.18,"p5":58.44,"a1":0.5,"a1b":2.14,"a1c":7.86,"a1d":15.26,"a2":19.54,"a2b":25.78,"c1":0.5,"c1b":7.3,"c1c":17.48,"c1d":24.76,"c2":32.98,"c2b":39.7,"c3":48.86,"c3b":54.72,"c3c":61.56,"c4":69.66,"c5":90.22,"c6":104.62,"r1":0.5,"r1b":12.26,"r2":19.36,"r3":29.9,"r4":37.04,"r4b":46.56,"s1":0.5,"s2":12.78,"s3":22.8,"s4":33.82,"s5":44.22,"s6":57.16,"d1":0.5,"d2":10.9,"d3":20.14,"d4":33.88,"d5":40.46,"b1":0.5,"b1b":4.06,"b1c":7.72,"b2":14,"y1":0.5,"y2":13.66,"y3":25.3,"y4":33.06,"y4b":43,"y5":50.98,"y6":64.58,"k1":0.5,"k2":9.4,"k3":20.6,"k4":31.12,"x1":0.5,"x2":6.42};
export const SCENE_DUR: Record<string, number> = {"problem":62.8,"answer":35.18,"circuit":112.48,"reset":58.26,"direction":73.5,"write":53.66,"blink":23.34,"delay":72.18,"current":45.58,"payoff":16};
export const VO_WORDS: Record<string, [string, number][]> = {
  p1: [["Let's",0],["say",0.3],["you",0.38],["want",0.48],["your",0.62],["code",0.76],["to",1.1],["switch",1.54],["on",1.92],["an",2.1],["LED,",2.28],["which",3.18],["is",3.4],["a",3.48],["small",3.6],["light.",3.82]],
  p2: [["The",0],["LED",0.28],["is",0.7],["wired",1.18],["to",1.62],["one",1.84],["of",1.94],["the",2.12],["chip's",2.12],["pins.",2.46],["A",3.34],["pin",3.44],["is",3.78],["a",4.08],["metal",4.22],["leg",4.46],["of",4.66],["the",4.78],["chip,",4.92],["and",5.48],["it's",5.68],["how",5.88],["your",6],["code",6.16],["reaches",6.56],["the",7],["outside",7.22],["world.",7.62],["This",8.48],["one",8.64],["is",8.86],["called",9.04],["GPIO2.",9.34]],
  p2b: [["The",0],["obvious",0.28],["first",0.64],["try",0.92],["is",1.28],["a",1.5],["single",1.72],["line,",1.94],["GPI",3],["offset",3.62],["level",4.14],["with",4.56],["a",4.94],["pin",5.1],["and",5.4],["a",5.78],["1",5.96],["-for",6.1],["-1.",6.3]],
  p3: [["Flash",0],["it",0.4],["onto",0.58],["the",0.74],["board,",0.92],["and",1.64],["the",1.66],["call",1.78],["returns",1.96],["ESPOK.",2.54],["Every",4.5],["ESPIDF",4.76],["call",6.56],["hands",6.8],["back",7.22],["a",7.44],["result",7.58],["like",7.86],["this",8.06],["when",8.36],["it's",8.52],["done,",8.74],["and",9.54],["ESPOK",9.66],["means",10.74],["it",11.36],["found",11.5],["nothing",11.74],["wrong.",12.06]],
  p3b: [["So",0],["there's",0.28],["no",0.46],["error",0.6],["at",0.86],["all,",1],["but",1.56],["the",1.66],["LED",1.8],["stays",2.16],["dark.",2.68]],
  p4: [["That's",0],["because",0.3],["at",0.52],["reset,",0.66],["the",1.6],["moment",1.68],["the",1.9],["chip",2.08],["starts",2.24],["up,",2.56],["every",3.3],["pin",3.52],["is",3.82],["only",4],["listening.",4.34],["It",5.4],["reads",5.5],["what's",5.84],["on",6.1],["its",6.18],["wire,",6.3],["but",6.72],["it",6.84],["doesn't",6.94],["push",7.26],["anything",7.46],["onto",7.82],["it.",8.14]],
  p4b: [["To",0],["light",0.26],["the",0.52],["LED,",0.76],["the",1.8],["pin",1.92],["has",2.06],["to",2.22],["drive",2.38],["the",2.68],["wire.",2.86],["Push",3.64],["it",3.76],["high",3.9],["itself.",4.06],["Until",5.1],["it",5.32],["is",5.44],["allowed",5.56],["to",5.82],["drive,",6.02],["setting",6.98],["the",7.2],["level",7.44],["changes",7.66],["nothing.",8.16]],
  p5: [["So",0],["how",0.3],["do",0.4],["you",0.48],["make",0.54],["a",0.64],["pin",0.74],["switch",0.96],["something",1.2],["on?",1.48]],
  a1: [["It",0],["takes",0.22],["two",0.4],["steps.",0.68]],
  a1b: [["First,",0],["you",0.88],["make",0.96],["the",1.08],["pin",1.22],["an",1.44],["output",1.6],["so",2.04],["it",2.52],["drives",2.64],["its",3.02],["wire",3.18],["instead",3.54],["of",3.84],["only",4.1],["listening",4.38],["to",4.82],["it.",5.06]],
  a1c: [["Then",0],["you",0.24],["set",0.36],["its",0.56],["level.",0.72],["1",1.72],["for",1.88],["high,",2.1],["0",3.14],["for",3.44],["low.",3.72],["The",4.48],["level",4.62],["is",4.84],["simply",5.08],["which",5.48],["of",5.74],["the",5.86],["two",5.94],["the",6.18],["pan",6.4],["is",6.58],["at.",6.72]],
  a1d: [["With",0],["a",0.26],["1,",0.38],["the",1.02],["pin",1.14],["goes",1.3],["high",1.56],["and",1.92],["the",2.6],["LED",2.72],["lights.",3.02]],
  a2: [["A",0],["pin",0.22],["that",0.38],["can",0.52],["do",0.64],["this",0.86],["is",1.1],["called",1.32],["AGPIO,",1.6],["a",3.64],["general",3.76],["purpose",4.12],["input",4.6],["output",5.08],["pin.",5.42]],
  a2b: [["Output",0],["means",0.5],["it",0.82],["can",0.94],["drive",1.02],["its",1.36],["wire,",1.54],["input",2.52],["means",2.82],["it",3.14],["can",3.24],["listen",3.36],["to",3.58],["it,",3.82],["and",4.5],["general",4.74],["purpose",5.2],["means",5.6],["your",5.98],["code",6.12],["decides",6.48],["which.",7.02]],
  c1: [["Before",0],["the",0.38],["code,",0.56],["let's",1.38],["look",1.48],["at",1.56],["the",1.66],["circuit.",1.82],["A",2.6],["circuit",2.74],["is",3.06],["the",3.52],["complete",3.7],["loop",4.12],["that",4.6],["electricity",4.94],["flows",5.52],["around.",6]],
  c1b: [["This",0],["one",0.32],["runs",0.56],["from",0.98],["GPIO2",1.28],["on",3.42],["the",3.58],["module",3.7],["through",4.12],["a",4.62],["resistor",4.76],["into",5.26],["the",5.84],["long",6.08],["leg",6.34],["of",6.64],["the",6.76],["LED",6.88],["and",7.32],["out",8.3],["of",8.58],["the",8.68],["short",8.84],["leg",9.06],["to",9.3],["ground.",9.46]],
  c1c: [["The",0],["module",0.26],["is",0.7],["the",0.96],["metal",1.14],["-lidded",1.4],["part",1.66],["that",1.94],["holds",2.22],["the",2.5],["chip,",2.72],["and",3.5],["ground",3.54],["is",3.96],["the",4.24],["circuit's",4.46],["zero",4.94],["volt",5.14],["point,",5.36],["where",5.96],["the",6.16],["loop",6.28],["ends.",6.44]],
  c1d: [["The",0],["resistor",0.24],["is",0.66],["a",1.1],["part",1.26],["that",1.46],["holds",1.68],["back",1.94],["the",2.3],["flow.",2.48],["This",3.34],["one",3.48],["is",3.7],["220",3.88],["ohms,",4.5],["and",5.42],["ohms",5.54],["measure",6],["how",6.3],["much",6.6],["it",6.86],["holds",6.96],["back.",7.18]],
  c2: [["When",0],["the",0.22],["pin",0.4],["is",0.58],["high,",0.76],["it",1.68],["sits",1.74],["at",1.9],["about",2.04],["3",2.24],[".3",2.66],["volts.",3.18],["Volts",4.2],["measure",4.4],["how",4.7],["hard",5.04],["the",5.42],["pin",5.62],["pushes.",5.8]],
  c2b: [["That",0],["push",0.28],["drives",0.62],["current,",1.1],["the",1.88],["flow",2],["of",2.3],["electricity,",2.5],["out",3.46],["of",3.58],["the",3.68],["pin",3.76],["through",4.1],["the",4.56],["resistor",4.72],["and",5.14],["the",5.38],["LED",5.5],["to",6],["ground",6.56],["in",7.06],["the",7.46],["LED",7.58],["lights.",7.94]],
  c3: [["Here's",0],["the",0.36],["same",0.48],["loop",0.74],["drawn",1.02],["as",1.48],["a",1.86],["schematic,",2.02],["which",3],["means",3.1],["with",3.34],["symbols",3.52],["instead",3.96],["of",4.38],["the",4.54],["real",4.64],["parts.",4.88]],
  c3b: [["The",0],["LED",0.26],["uses",0.66],["up",1.12],["about",1.32],["2",1.6],["volts",1.9],["of",2.28],["the",2.42],["3",2.54],[".3,",2.88],["which",3.88],["leaves",4.1],["1",4.26],[".3",4.56],["volts",5.14],["across",5.44],["the",5.82],["resistor.",5.98]],
  c3c: [["1",0],[".3",0.46],["volts",1.12],["across",1.4],["220",1.84],["ohms",2.68],["gives",3.3],["about",3.52],["6",3.82],["milliamps,",4.14],["and",5.24],["milliamps",5.32],["measure",5.78],["how",6.12],["much",6.36],["current",6.62],["flows.",6.92]],
  c4: [["So",0],["why",0.34],["GPIO2",0.56],["and",1.92],["not",2.46],["just",2.64],["any",2.82],["pin?",3.04],["Pins",3.78],["34",3.98],["to",4.48],["39",4.72],["can",5.22],["only",5.72],["be",5.98],["inputs.",6.22],["They",7.14],["listen,",7.26],["but",7.68],["they",7.8],["can't",7.94],["drive.",8.34],["Pins",9.38],["6",9.62],["to",9.92],["11",10.1],["are",10.44],["wired",10.76],["to",11.26],["the",11.5],["flash",11.7],["chip",11.94],["where",12.34],["your",12.76],["program",12.94],["is",13.22],["stored.",13.42],["And",14.28],["pins",14.4],["1",14.7],["and",15.06],["3",15.4],["carry",15.96],["the",16.48],["serial",16.68],["line",16.98],["that",17.4],["flashes",17.7],["your",18.06],["program",18.28],["and",18.7],["prints",19.22],["the",19.44],["log.",19.62]],
  c5: [["GPIO2",0.76],["is",1.26],["also",1.68],["a",2.08],["strapping",2.3],["pin.",2.64],["The",3.4],["chip",3.48],["reads",3.68],["it",3.94],["at",4.04],["reset",4.18],["to",4.5],["decide",4.7],["how",5.04],["to",5.2],["boot,",5.34],["that",6.2],["is,",6.28],["how",6.74],["to",6.82],["start",6.96],["up.",7.16],["Wire",7.86],["to",8.02],["ground",8.16],["through",8.5],["the",8.74],["LED.",8.92],["It",9.96],["stays",10.06],["low,",10.28],["and",11.24],["low",11.32],["is",11.48],["safe",11.64],["for",12],["both",12.32],["booting",12.5],["and",13.12],["flashing.",13.34]],
  c6: [["Many",0],["boards",0.3],["already",0.62],["have",0.96],["an",1.18],["LED",1.3],["on",1.68],["GPIO",2.04],["too,",2.62],["but",3.62],["not",3.9],["all",4.1],["of",4.28],["them,",4.4],["so",5],["check",5.12],["yours.",5.38]],
  r1: [["Now",0],["for",0.28],["the",0.44],["code.",0.52],["In",1.26],["AppMain,",1.38],["where",2.12],["your",2.26],["program",2.42],["starts,",2.68],["the",3.56],["first",3.68],["call",3.88],["is",4.16],["GPIOResetPin.",4.44],["It",7.28],["takes",7.4],["one",7.64],["argument,",7.94],["the",8.72],["value",8.9],["inside",9.22],["the",9.64],["brackets,",9.86],["and",10.7],["that's",10.8],["the",11.04],["pin.",11.14]],
  r1b: [["LED",0],["here",0.5],["is",0.9],["just",1.28],["a",1.48],["name.",1.64],["At",2.36],["the",2.44],["top",2.58],["of",2.74],["the",2.86],["file,",2.96],["we",3.72],["defined",3.82],["LED",4.22],["as",4.84],["GPIO2.",5.4]],
  r2: [["That's",0],["the",0.42],["GPIO",0.48],["number,",1.2],["not",2.24],["where",2.52],["the",2.66],["pin",2.8],["sits",2.94],["on",3.2],["a",3.36],["module.",3.46],["On",4.28],["the",4.36],["room",4.54],["module,",4.72],["GPIO2",5.7],["is",6.7],["the",7.06],["24th",7.26],["pin,",7.8],["and",8.56],["its",8.66],["label",8.78],["says",9],["I02.",9.26]],
  r3: [["The",0],["ESP32",0.28],["has",1.24],["34",1.66],["GPIO",2.22],["pins",3.12],["and",4.32],["28",4.86],["of",5.24],["them",5.38],["can",5.58],["be",5.82],["outputs.",6]],
  r4: [["Resetting",0],["puts",0.54],["the",0.74],["pin",0.94],["back",1.06],["to",1.42],["a",1.62],["known",1.76],["starting",1.96],["point,",2.34],["whatever",3.34],["it",3.6],["was",3.74],["doing",3.92],["before,",4.12],["a",5.18],["plain",5.34],["GPIO",5.6],["pin,",6.3],["not",7.14],["listening",7.44],["and",7.84],["not",8.26],["driving.",8.44]],
  r4b: [["It",0],["also",0.22],["switches",0.5],["on",0.92],["a",1.08],["weak",1.22],["pull",1.34],["up,",1.64],["a",2.44],["large",2.58],["resistor",2.9],["inside",3.4],["the",3.96],["chip",4.2],["that",4.42],["gently",4.66],["holds",5.02],["the",5.3],["pin",5.48],["high,",5.66],["so",6.66],["it",6.74],["isn't",6.84],["left",7.1],["floating,",7.24],["drifting",8.02],["somewhere",8.38],["between",8.84],["high",9.22],["and",9.5],["low.",9.68]],
  s1: [["Next,",0],["GPIO",1.02],["Set",1.78],["Direction",2.48],["makes",2.86],["the",3.36],["pin",3.56],["and",3.68],["output.",3.82],["It",4.7],["takes",4.82],["two",5.02],["arguments,",5.26],["the",6.28],["pin",6.42],["and",6.74],["the",7.14],["mode,",7.24],["which",7.9],["is",8],["what",8.1],["the",8.22],["pin",8.34],["does,",8.54],["output,",9.56],["input,",10.52],["or",10.92],["both.",11.32]],
  s2: [["GPIO",0],["mode",0.74],["output",1.4],["switches",1.9],["the",2.36],["pin's",2.58],["output",2.96],["on.",3.2],["Until",3.92],["now,",4.16],["the",5.02],["pin",5.12],["wasn't",5.36],["driving",5.78],["anything.",6.12],["Now",7.08],["it",7.2],["can",7.26],["drive",7.38],["the",7.76],["wire",7.96],["high",8.24],["or",8.64],["low.",9.04]],
  s3: [["It's",0],["output",0.34],["only",0.64],["though.",1.12],["The",2],["pin",2.1],["drives",2.28],["its",2.66],["wire,",2.84],["but",3.52],["it",3.6],["no",3.72],["longer",3.84],["listens",4.1],["to",4.42],["it.",4.64],["If",5.24],["you",5.32],["ever",5.46],["need",5.62],["both",5.92],["at",6.26],["once,",6.44],["there's",7.18],["GPIO",7.44],["Mode",8.52],["Input",9.4],["Output.",9.86]],
  s4: [["What",0],["if",0.22],["you",0.34],["try",0.42],["this",0.56],["on",0.74],["a",0.84],["pin",0.98],["that",1.16],["can't",1.34],["drive,",1.76],["like",2.18],["34?",2.26],["It",3.4],["prints",3.5],["an",3.72],["error",3.9],["in",4.1],["the",4.24],["log",4.4],["and",4.74],["returns",5.14],["ESPERRORINVALIDARG,",5.68],["which",8.48],["means",8.58],["one",8.78],["of",8.92],["the",8.98],["arguments",9.12],["was",9.44],["wrong.",9.62]],
  s5: [["ESP",0.12],["Error",0.6],["Check",0.96],["is",1.26],["a",1.56],["wrapper",1.78],["you",2],["put",2.18],["around",2.28],["a",2.5],["call.",2.64],["It",3.36],["checks",3.4],["the",3.58],["result",3.72],["for",3.94],["you,",4.16],["and",4.86],["if",4.96],["the",5.04],["result",5.18],["is",5.44],["not",5.64],["ESP",5.98],["OK,",6.46],["it",7.4],["prints",7.52],["where",7.72],["the",7.84],["problem",8],["is",8.3],["and",8.72],["stops",9.02],["the",9.38],["program,",9.6],["instead",10.46],["of",10.74],["letting",10.92],["the",11.08],["mistake",11.22],["slip",11.52],["by.",11.8]],
  s6: [["One",0],["more",0.3],["detail.",0.48],["Nobody",1.64],["promises",1.86],["which",2.42],["level",2.8],["the",3.02],["pin",3.26],["starts",3.4],["at",3.8],["the",3.94],["moment",4.02],["its",4.3],["output",4.48],["switches",4.98],["on.",5.38],["If",6.16],["that",6.28],["matters,",6.46],["call",7.34],["GPIO",7.46],["set",8.58],["level",9.36],["first.",9.62],["The",10.6],["pin",10.72],["remembers",10.9],["the",11.26],["level",11.5],["and",11.8],["starts",12.32],["there",12.66],["as",12.9],["soon",13.16],["as",13.32],["it",13.46],["becomes",13.58],["an",13.86],["output.",14.02]],
  d1: [["Then,",0],["GPIO",1.42],["Set",1.44],["Level",2.28],["sets",2.62],["the",3.16],["level.",3.36],["It",4.08],["takes",4.18],["two",4.44],["arguments,",4.74],["the",5.92],["pin",6.02],["and",6.36],["the",6.84],["level,",6.98],["which",7.76],["is",7.86],["one",8],["for",8.26],["high",8.46],["and",8.74],["zero",8.96],["for",9.24],["low.",9.48]],
  d2: [["A",0],["1",0.24],["drives",0.4],["the",0.74],["pin",0.94],["to",1.12],["3",1.36],[".3",1.74],["volts",2.3],["and",2.7],["the",3.24],["LED",3.34],["lights.",3.7],["A",4.72],["0",4.88],["pulls",5.16],["it",5.64],["to",5.8],["0",5.96],["volts",6.22],["and",6.7],["the",7.24],["LED",7.38],["goes",7.78],["dark.",8.18]],
  d3: [["High",0],["is",0.34],["always",0.5],["close",0.82],["to",1.16],["3",1.4],[".3",1.72],["volts,",2.28],["and",3.18],["low",3.28],["is",3.56],["always",3.9],["close",4.18],["to",4.46],["zero.",4.68],["Those",5.52],["are",5.68],["the",5.8],["only",5.94],["two",6.26],["levels",6.6],["a",6.9],["digital",7.08],["output",7.38],["gives",7.88],["you.",8.4],["And",9.22],["that's",9.3],["what",9.52],["digital",9.66],["means,",9.96],["two",11.08],["levels",11.28],["with",11.82],["nothing",12.28],["in",12.68],["between.",12.88]],
  d4: [["The",0],["level",0.28],["is",0.52],["a",0.88],["whole",1.02],["number.",1.16],["Zero",2.16],["is",2.3],["low,",2.62],["and",3.3],["any",3.7],["number",4.02],["that",4.26],["isn't",4.42],["zero",4.76],["counts",5.04],["as",5.4],["high.",5.62]],
  d5: [["and",0],["the",0.2],["call",0.34],["doesn't",0.52],["wait.",0.88],["GPIO",1.88],["set",2.32],["level",2.88],["sets",3.16],["the",3.44],["pin,",3.64],["returns",4.38],["ESP",4.8],["OK,",5.18],["and",6.36],["comes",6.46],["straight",6.68],["back.",7.02],["The",7.9],["pin",8.04],["then",8.28],["holds",8.48],["that",8.86],["level",9.1],["on",9.42],["its",9.6],["own",9.72],["until",10.06],["you",10.74],["set",10.92],["again.",11.1]],
  b1: [["Put",0],["it",0.24],["all",0.36],["together",0.52],["and",0.96],["you",1.58],["get",1.66],["a",1.78],["blinking",1.96],["LED.",2.42]],
  b1b: [["In",0],["AppMain,",0.26],["you",1.04],["reset",1.16],["the",1.48],["pin",1.66],["and",1.98],["make",2.44],["it",2.58],["an",2.68],["output.",2.76]],
  b1c: [["Then,",0],["forever.",0.66],["Set",1.54],["a",1.64],["high.",1.78],["Wait",2.52],["half",2.64],["a",2.88],["second.",3.08],["Set",3.76],["it",3.96],["low.",4.08],["Wait",4.82],["half",4.96],["a",5.22],["second.",5.44]],
  b2: [["The",0],["LED",0.26],["turns",0.64],["on",1.08],["and",1.46],["off",1.74],["about",2.2],["once",2.62],["a",3],["second,",3.2],["for",3.86],["as",4.06],["long",4.16],["as",4.4],["the",4.54],["board",4.66],["has",4.84],["power.",5.02]],
  y1: [["To",0],["wait,",0.26],["you",0.92],["ask",1.06],["FreeRTOS,",1.36],["the",2.88],["small",2.98],["operating",3.28],["system",3.7],["inside",4.2],["ESP",4.88],["-IDF",5.58],["that",6.32],["runs",6.5],["your",6.68],["program.",6.86],["You",7.74],["call",7.84],["VTAS",8.16],["Delay",8.92],["with",9.24],["the",9.88],["time",10.04],["converted",10.24],["by",10.66],["PDMS",10.86],["to",11.82],["Tix.",12.14]],
  y2: [["FreeRTOS",0.24],["counts",0.94],["time",1.42],["in",1.68],["ticks.",1.84],["By",2.68],["default,",2.82],["it",3.86],["ticks",3.94],["a",4.2],["hundred",4.36],["times",4.58],["every",5.02],["second.",5.5],["So",6.56],["one",6.6],["tick",6.94],["is",7.2],["10",7.48],["milliseconds",7.78],["and",8.3],["500",8.94],["milliseconds",9.54],["is",10.12],["50",10.32],["ticks.",10.58]],
  y3: [["The",0],["conversion",0.22],["rounds",0.7],["down.",1.04],["If",1.82],["you",1.92],["ask",2.08],["for",2.22],["five",2.36],["milliseconds,",2.6],["you",3.36],["get",3.38],["zero",3.58],["ticks,",3.92],["and",4.82],["a",4.94],["delay",5.04],["of",5.28],["zero",5.46],["doesn't",5.9],["wait",6.56],["at",6.72],["all.",6.86]],
  y4: [["FreeRTOS",0.44],["calls",1.02],["a",1.34],["running",1.5],["program",1.74],["a",2.1],["task,",2.28],["so",3.04],["AppMain",3.1],["is",3.52],["your",3.66],["task.",3.8],["While",4.74],["it",4.84],["waits,",4.98],["it's",5.62],["blocked.",5.82],["FreeRTOS",6.96],["puts",7.54],["it",7.84],["to",7.94],["sleep",8.06],["until",8.36],["the",8.64],["time",8.78],["is",9.02],["up.",9.16]],
  y4b: [["That",0],["leaves",0.26],["the",0.46],["processor",0.64],["free",1.12],["for",1.62],["other",1.92],["work,",2.16],["and",3.06],["the",3.1],["pin",3.2],["keeps",3.58],["its",4.14],["level",4.34],["by",4.56],["itself",4.78],["because",5.24],["nothing",5.58],["has",5.96],["to",6.14],["keep",6.3],["holding",6.5],["it",6.84],["high.",7.02]],
  y5: [["If",0],["you",0.22],["take",0.34],["the",0.5],["delays",0.62],["out,",0.9],["your",1.6],["loop",1.72],["never",1.94],["sleeps,",2.28],["so",3.18],["nothing",3.36],["else",3.7],["ever",4.08],["gets",4.46],["a",4.62],["turn.",4.74],["After",5.46],["five",5.64],["seconds,",5.92],["the",6.8],["task",6.9],["watchdog",7.2],["complains.",7.7],["That's",8.88],["a",9.1],["check",9.1],["built",9.3],["into",9.56],["ESP",9.88],["-ID",10.54],["-F",10.98],["that",11.5],["warns",11.92],["you",12.32],["when",12.52],["that",12.64],["happens.",12.78]],
  y6: [["And",0],["the",0.22],["pin",0.34],["flips",0.52],["far",0.88],["too",1.26],["fast",1.76],["to",2.16],["see,",2.36],["so",3.18],["the",3.3],["LED",3.48],["just",3.88],["looks",4.22],["dimmer,",4.44],["not",5.06],["off.",5.28]],
  k1: [["Your",0],["code",0.24],["decides",0.58],["whether",1.18],["the",1.36],["LED",1.58],["is",2.04],["on",2.6],["or",2.82],["off.",2.98],["The",3.84],["resistor",3.92],["decides",4.26],["how",4.92],["much",5.22],["current",5.44],["flows",5.82],["and",6.42],["so",7.06],["how",7.28],["bright",7.5],["it",7.88],["is.",8.04]],
  k2: [["With",0],["220",0.26],["ohms,",0.88],["you",1.74],["get",1.78],["about",1.9],["6",2.1],["milliamps.",2.44],["With",3.66],["1",3.8],["kiloohm,",4.12],["that",5.18],["1",5.24],[",000",5.4],["ohms,",5.82],["you",6.48],["get",6.56],["about",6.7],["1",6.98],[".3",7.3],["milliamps,",7.84],["and",8.8],["the",8.86],["LED",9],["is",9.44],["dimmer.",9.98]],
  k3: [["But",0],["remember,",0.28],["a",1.16],["pin",1.18],["is",1.44],["there",1.58],["to",1.7],["send",1.82],["a",1.96],["signal,",2.12],["on",2.7],["or",3],["off,",3.18],["not",4.02],["to",4.22],["power",4.34],["things.",4.54],["By",5.5],["default,",5.64],["it",6.66],["can",6.72],["deliver",6.82],["about",7.14],["20",7.44],["milliamps",7.84],["and",8.3],["about",8.84],["40",9.06],["at",9.46],["most.",9.6]],
  k4: [["A",0],["motor,",0.24],["or",0.96],["a",1.04],["long",1.22],["strip",1.4],["of",1.66],["LEDs,",1.86],["needs",2.82],["far",2.96],["more",3.22],["than",3.46],["that.",3.6],["For",4.36],["those,",4.46],["the",5.32],["pin",5.48],["switches",5.76],["a",6.26],["transistor,",6.52],["a",7.48],["small",7.62],["electronic",7.98],["switch",8.52],["that",8.88],["can",9.06],["handle",9.18],["the",9.5],["big",9.66],["current,",9.82],["and",10.66],["the",10.72],["transistor",10.88],["switches",11.46],["the",12],["motor.",12.2]],
  x1: [["So,",0],["make",1],["the",1.08],["pin",1.22],["an",1.36],["output,",1.48],["then",2.34],["set",2.58],["its",2.84],["level.",3],["That's",3.88],["GPIO.",4.22]],
  x2: [["Next",0],["up,",0.32],["GPIO",1.32],["input,",2.12],["where",3.3],["your",3.6],["code",3.74],["reads",4.04],["a",4.3],["button.",4.42]],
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

export const TAIL: Record<string, number> = { problem: 2.6, answer: 2.0, circuit: 2.2, reset: 1.8, direction: 2.0, write: 1.8, blink: 4.0, delay: 2.0, current: 2.0, payoff: 5.0 };
const dur = (id: string, fallback: number) => SCENE_DUR[id] ?? fallback;
export const SCENES = [
  { id: 'problem', dur: dur('problem', 19.1) },
  { id: 'answer', dur: dur('answer', 12.6) },
  { id: 'circuit', dur: dur('circuit', 66.7) },
  { id: 'reset', dur: dur('reset', 30.7) },
  { id: 'direction', dur: dur('direction', 54.0) },
  { id: 'write', dur: dur('write', 44.5) },
  { id: 'blink', dur: dur('blink', 19.0) },
  { id: 'delay', dur: dur('delay', 52.4) },
  { id: 'current', dur: dur('current', 33.7) },
  { id: 'payoff', dur: dur('payoff', 8.7) },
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
export const GPIO_FRAMES = Math.round(SECONDS * FPS);

// ── shared numbers (FACTS.md) ──────────────────────────────────────────────

export const PIN = 2;
export const MODULE_PIN = 24; // ESP32-WROOM-32E: IO2 is module pin 24
export const VDD = 3.3;
export const LED_VF = 2.0; // typical red LED — UNVERIFIED for the kit
export const R1 = 220;
export const R2 = 1000;
/** LED current through resistor r, mA */
export const ledMa = (r: number) => ((VDD - LED_VF) / r) * 1000;
export const VOH_MIN = 2.64; // 0.8 × VDD
export const VOL_MAX = 0.33; // 0.1 × VDD
export const DRIVE_DEFAULT_MA = 20;
export const DRIVE_MAX_MA = 40;
/** FreeRTOS: CONFIG_FREERTOS_HZ default */
export const TICK_HZ = 100;
export const DELAY_MS = 500;
/** pdMS_TO_TICKS — integer division, rounds down (projdefs.h) */
export const msToTicks = (ms: number) => Math.floor((ms * TICK_HZ) / 1000);

/** blink: is the pin high, `s` real seconds after the loop starts? (HIGH first) */
export const blinkHigh = (s: number) => s >= 0 && s % ((2 * DELAY_MS) / 1000) < DELAY_MS / 1000;

// ── 1. the problem ─────────────────────────────────────────────────────────

/** QEMU, lab/logs/v1.log: the first try, with its return value printed */
export const LOG_FIRST_TRY = ['I (3244) main_task: Calling app_main()', 'I (3254) lab: gpio_set_level returned ESP_OK', 'I (3254) main_task: Returned from app_main()'];

/** the first try, as the learner would type it (the answer scene adds the missing line) */
export const FIRST_TRY = ['#define LED GPIO_NUM_2', '', 'void app_main(void)', '{', '    gpio_set_level(LED, 1);', '}'];
export const FIRST_TRY_LIVE = 4;

export const PROBLEM = {
  ledIn: w('p1', 'LED'),
  pinIn: w('p2', 'pin'),
  gpio2: w('p2', 'called'),
  codeIn: w('p2b', 'line'),
  run: w('p3', 'Flash'),
  espOk: w('p3', 'returns', 0, 0.4),
  result: w('p3', 'result'),
  dark: w('p3b', 'dark'),
  reset: w('p4', 'reset'),
  listening: w('p4', 'listening'),
  drive: w('p4b', 'drive'),
  question: at('p5'),
};

// ── 2. the answer ──────────────────────────────────────────────────────────

/** the same program with the missing step put in, on the problem's own picture */
export const ANSWER_CODE = ['#define LED GPIO_NUM_2', '', 'void app_main(void)', '{', '    gpio_set_direction(LED, GPIO_MODE_OUTPUT);', '    gpio_set_level(LED, 1);', '}'];
export const ANSWER_IDX = { direction: 4, level: 5 };

export const ANSWER = {
  steps: at('a1'),
  output: w('a1b', 'output'),
  drives: w('a1b', 'drives'),
  level: w('a1c', 'level'),
  levelDef: w('a1c', 'simply'),
  lights: w('a1d', 'lights'),
  /** G·P·I·O, letter by letter, just after "called" */
  letters: [0, 0.3, 0.58, 0.82].map((d) => w('a2', 'called', 0, 0.45 + d)) as unknown as readonly [number, number, number, number],
  words: [w('a2', 'general'), w('a2', 'purpose'), w('a2', 'input'), w('a2', 'output')] as unknown as readonly [number, number, number, number],
  defs: { output: w('a2b', 'Output'), input: w('a2b', 'input'), general: w('a2b', 'general') },
};

// ── 3. the circuit ─────────────────────────────────────────────────────────

export const CIRCUIT = {
  code: 'GPIO 2 → 220 Ω → LED → GND',
  run: w('c1', 'circuit'),
  args: [
    { token: 'GPIO 2', at: w('c1b', 'runs'), title: 'pin', value: 'GPIO 2', sub: 'module pin 24 · IO2' },
    { token: '220 Ω', at: w('c1b', 'resistor', 0, -0.3), title: 'resistor', value: '220 Ω', sub: 'red · red · brown · gold' },
    { token: 'LED', at: w('c1b', 'long'), title: 'LED', value: 'long leg → +', sub: 'short leg → ground' },
    { token: 'GND', at: w('c1b', 'ground'), title: 'ground', value: 'GND · 0 V', sub: 'module pin 15' },
  ],
  views: {
    wiring: at('c1') + 0.7,
    ohm: at('c3'),
    pins: at('c4'),
    strap: at('c5'),
  },
  wiring: {
    loop: w('c1', 'loop'),
    module: w('c1c', 'module'),
    groundDef: w('c1c', 'ground'),
    resistorDef: w('c1d', 'resistor'),
    ohms: w('c1d', 'ohms'),
    high: w('c2', 'high'),
    volts: w('c2', 'volts', 0, -0.6),
    voltsDef: w('c2', 'push'),
    current: w('c2b', 'current'),
    lights: w('c2b', 'lights'),
  },
  ohm: {
    same: w('c3', 'same'),
    symbols: w('c3', 'symbols'),
    drops: w('c3b', 'uses'),
    leaving: w('c3b', 'leaves'),
    over: w('c3c', 'across'),
    ma: w('c3c', 'milliamps', 0, -0.4),
    maDef: w('c3c', 'measure'),
  },
  pins: {
    inputs: w('c4', 'inputs', 0, -1.2),
    flash: w('c4', 'flash', 0, -1.0),
    uploads: w('c4', 'carry', 0, -0.8),
  },
  strap: {
    strap: w('c5', 'strapping'),
    reset: w('c5', 'reset'),
    ground: w('c5', 'ground'),
    safe: w('c5', 'safe'),
    boards: at('c6'),
    check: w('c6', 'check'),
  },
  captions: [
    { at: at('c1'), text: 'a circuit = the complete loop electricity flows round' },
    { at: at('c1b'), text: 'GPIO 2 (module pin 24) → 220 Ω → LED (long leg +) → GND' },
    { at: at('c1c'), text: 'module = the part that holds the chip · ground (GND) = the 0 V point the loop ends at' },
    { at: at('c1d'), text: 'resistor = holds back the flow · 220 ohms (Ω) = how much it holds back' },
    { at: at('c2'), text: 'pin HIGH ≈ 3.3 V · volts = how hard the pin pushes' },
    { at: at('c2b'), text: 'current = the flow of electricity: pin → resistor → LED → ground → the LED lights' },
    { at: at('c3'), text: 'schematic = the same circuit drawn with symbols' },
    { at: at('c3b'), text: '3.3 V − 2.0 V across the LED = 1.3 V across the resistor' },
    { at: at('c3c'), text: '1.3 V ÷ 220 Ω ≈ 5.9 mA · milliamps (mA) measure current' },
    { at: at('c4'), text: 'avoid: 34–39 input only · 6–11 flash · 1 & 3 the serial line (flashing + log)' },
    { at: at('c5'), text: 'GPIO 2 is read at reset — an LED to ground keeps it low ✓' },
    { at: at('c6'), text: 'an LED already on GPIO 2? depends on the board — check yours' },
  ] as Caption[],
};

// ── 4. gpio_reset_pin ──────────────────────────────────────────────────────

export const RESET = {
  code: 'gpio_reset_pin(LED);',
  run: w('r1', 'call', 0, 0.5), // "the first call is gpio_reset_pin" (Whisper merges the name)
  args: [{ token: 'LED', at: w('r1', 'brackets', 0, 0.8), title: 'pin', value: 'GPIO_NUM_2', sub: '#define LED GPIO_NUM_2' }],
  views: {
    name: at('r1b'),
    module: at('r2'),
    count: at('r3'),
    state: at('r4'),
  },
  name: {
    define: w('r1b', 'top'),
    num2: w('r1b', 'defined'),
  },
  module: {
    gpio: w('r2', 'number'),
    notPos: w('r2', 'sits'),
    wroom: w('r2', 'module', 1),
    pin24: w('r2', 'pin', 1),
    io2: w('r2', 'label'),
  },
  count: {
    has34: w('r3', 'has', 0, 0.3),
    out28: w('r3', 'outputs', 0, -1.4),
  },
  state: {
    known: w('r4', 'known'),
    gpio: w('r4', 'plain'),
    input: w('r4', 'listening'),
    output: w('r4', 'driving'),
    pullup: w('r4b', 'pull'),
    holds: w('r4b', 'holds'),
    floating: w('r4b', 'floating'),
  },
  captions: [
    { at: at('r1'), text: 'gpio_reset_pin(pin) — first thing in app_main() · argument = the value inside the brackets' },
    { at: at('r1b'), text: '#define LED GPIO_NUM_2 — LED is just our name for the pin' },
    { at: at('r2'), text: 'GPIO number ≠ module pin number · WROOM-32E: IO2 = pin 24' },
    { at: at('r3'), text: '34 GPIO pins · 28 can be outputs (34–39 are input only)' },
    { at: at('r4'), text: 'reset → a plain GPIO pin · not listening · not driving' },
    { at: at('r4b'), text: 'pull-up = a weak resistor inside the chip to 3.3 V · floating = drifting between high and low' },
  ] as Caption[],
};

// ── 5. gpio_set_direction ──────────────────────────────────────────────────

/** QEMU, lab/logs/v2.log and v3.log */
export const LOG_INPUT_ONLY = 'E (3226) gpio: io_num=34 can only be input';
export const LOG_CHECK = 'ESP_ERROR_CHECK failed: esp_err_t 0x102 (ESP_ERR_INVALID_ARG) at 0x400d5889';

export const DIRECTION = {
  code: 'gpio_set_direction(LED, GPIO_MODE_OUTPUT);',
  run: w('s1', 'direction'),
  args: [
    { token: 'LED', at: w('s1', 'pin', 1), title: 'pin', value: 'GPIO_NUM_2', sub: 'which pin' },
    { token: 'GPIO_MODE_OUTPUT', at: w('s1', 'mode'), title: 'mode', value: 'GPIO_MODE_OUTPUT', sub: 'what the pin does' },
  ],
  views: {
    driver: at('s2'),
    modes: at('s3'),
    fail: at('s4'),
    start: at('s6'),
  },
  driver: {
    on: w('s2', 'switches'),
    listening: w('s2', 'Until'),
    drive: w('s2', 'drive'),
    high: w('s2', 'high'),
    low: w('s2', 'low'),
  },
  modes: {
    outOnly: w('s3', 'output'),
    inputOff: w('s3', 'longer'),
    inout: w('s3', 'both'),
  },
  fail: {
    code: w('s4', 'drive', 0, 0.4),
    log: w('s4', 'prints'),
    ret: w('s4', 'returns'),
    wrong: w('s4', 'wrong'),
    wrap: at('s5'),
    checks: w('s5', 'checks'),
    stops: w('s5', 'stops'),
  },
  start: {
    unknown: w('s6', 'promises'),
    first: w('s6', 'first'),
    waits: w('s6', 'remembers'),
    on: w('s6', 'becomes'),
  },
  captions: [
    { at: at('s1'), text: 'gpio_set_direction(pin, mode) · mode = what the pin does: output, input or both' },
    { at: at('s2'), text: 'GPIO_MODE_OUTPUT switches the pin\'s output on: not driving → driving' },
    { at: at('s3'), text: 'GPIO_MODE_OUTPUT = drives only · GPIO_MODE_INPUT_OUTPUT = drives and listens' },
    { at: at('s4'), text: 'GPIO 34 → E gpio: io_num=34 can only be input → ESP_ERR_INVALID_ARG (an argument was wrong)' },
    { at: at('s5'), text: 'ESP_ERROR_CHECK(…) checks the result for you: not ESP_OK → print where, and stop' },
    { at: at('s6'), text: 'gpio_set_level() first → the pin starts at that level the moment it becomes an output' },
  ] as Caption[],
};

// ── 6. gpio_set_level ──────────────────────────────────────────────────────

export const WRITE = {
  code: 'gpio_set_level(LED, 1);',
  run: w('d1', 'level'),
  args: [
    { token: 'LED', at: w('d1', 'pin'), title: 'pin', value: 'GPIO_NUM_2', sub: 'the pin you set up' },
    { token: '1', at: w('d1', 'level', 2), title: 'level', value: '1 or 0', sub: '1 = high · 0 = low' },
  ],
  views: {
    level: at('d2'),
    bands: at('d3'),
    value: at('d4'),
    cpu: at('d5'),
  },
  level: {
    high: at('d2'),
    volts: w('d2', 'volts', 0, -0.6),
    lights: w('d2', 'lights'),
    low: w('d2', 'pulls'),
    dark: w('d2', 'dark'),
  },
  bands: {
    highAt: w('d3', 'High'),
    voh: w('d3', 'volts', 0, -0.6),
    lowAt: w('d3', 'low'),
    vol: w('d3', 'zero'),
    only: w('d3', 'only'),
    digital: w('d3', 'digital', 1),
  },
  value: {
    whole: w('d4', 'whole'),
    zero: w('d4', 'Zero'),
    any: w('d4', 'any'),
  },
  cpu: {
    wait: w('d5', 'wait'),
    returns: w('d5', 'returns'),
    holds: w('d5', 'holds'),
  },
  captions: [
    { at: at('d1'), text: 'gpio_set_level(pin, level) — level = 1 for high, 0 for low' },
    { at: at('d2'), text: '1 → 3.3 V, LED on · 0 → 0 V, LED off' },
    { at: at('d3'), text: 'digital = two levels, nothing in between (guaranteed: HIGH ≥ 2.64 V · LOW ≤ 0.33 V)' },
    { at: at('d4'), text: 'the level is a whole number: 0 → LOW · anything else → HIGH' },
    { at: at('d5'), text: 'sets the pin and returns ESP_OK at once — the pin holds its level by itself' },
  ] as Caption[],
};

// ── 7. blink ───────────────────────────────────────────────────────────────

export const BLINK = {
  preamble: ['#include "driver/gpio.h"', '#include "freertos/FreeRTOS.h"', '#include "freertos/task.h"', '#define LED GPIO_NUM_2', ''],
  lines: [
    'void app_main(void)',
    '{',
    '    gpio_reset_pin(LED);',
    '    gpio_set_direction(LED, GPIO_MODE_OUTPUT);',
    '',
    '    while (1) {',
    '        gpio_set_level(LED, 1);',
    '        vTaskDelay(pdMS_TO_TICKS(500));',
    '        gpio_set_level(LED, 0);',
    '        vTaskDelay(pdMS_TO_TICKS(500));',
    '    }',
    '}',
  ],
  /** indices into `lines` */
  idx: { reset: 2, direction: 3, high: 6, delay1: 7, low: 8, delay2: 9 },
  resetLine: w('b1b', 'reset'),
  directionLine: w('b1b', 'output'),
  run: w('b1c', 'high'), // the loop starts, in real time
  second: w('b2', 'once'),
  captions: [
    { at: at('b1'), text: 'the whole program: set the pin up once, then loop forever' },
    { at: at('b1b'), text: 'app_main(): gpio_reset_pin → gpio_set_direction' },
    { at: at('b1c'), text: 'while (1): HIGH · wait 500 ms · LOW · wait 500 ms · real time' },
    { at: at('b2'), text: 'HIGH 500 ms + LOW 500 ms → one blink a second · real time' },
  ] as Caption[],
};

// ── 8. vTaskDelay(pdMS_TO_TICKS(500)) ─────────────────────────────────────

/** QEMU, lab/logs/v4.log: the loop without delays */
export const LOG_WDT = ['E (8647) task_wdt: Task watchdog got triggered. The following tasks/users did not reset the watchdog in time:', 'E (8647) task_wdt:  - IDLE0 (CPU 0)'];

export const DELAY = {
  code: 'vTaskDelay(pdMS_TO_TICKS(500));',
  run: w('y1', 'wait'),
  args: [
    { token: 'vTaskDelay', at: w('y1', 'call'), title: 'FreeRTOS', value: 'vTaskDelay', sub: 'put this task to sleep for n ticks' },
    { token: 'pdMS_TO_TICKS(500)', at: w('y1', 'converted'), title: 'ms → ticks', value: 'pdMS_TO_TICKS(500)', sub: '500 ms → ticks' },
  ],
  views: {
    ticks: at('y2'),
    round: at('y3'),
    sleep: at('y4'),
    wdt: at('y5'),
    dimmer: at('y6'),
  },
  freertos: w('y1', 'operating'),
  ticks: {
    hz: w('y2', 'times', 0, -0.5),
    tick10: w('y2', 'milliseconds', 0, -0.5),
    fifty: w('y2', 'ticks', 2, -0.6), // 50 ticks sweep in a real half second
  },
  round: {
    down: w('y3', 'down'),
    five: w('y3', 'milliseconds', 0, -0.6),
    zero: w('y3', 'zero'),
    noWait: w('y3', 'wait'),
  },
  sleep: {
    task: w('y4', 'task'),
    blocked: w('y4', 'blocked'),
    asleep: w('y4', 'sleep'),
    free: w('y4b', 'free'),
    keeps: w('y4b', 'keeps'),
  },
  wdt: {
    out: w('y5', 'delays'),
    turn: w('y5', 'turn'),
    five: w('y5', 'complains'),
    check: w('y5', 'check'),
  },
  dimmer: {
    fast: w('y6', 'fast'),
    dim: w('y6', 'dimmer'),
  },
  captions: [
    { at: at('y1'), text: 'FreeRTOS = the small operating system inside ESP-IDF · vTaskDelay(ticks) · pdMS_TO_TICKS(ms) converts' },
    { at: at('y2'), text: 'CONFIG_FREERTOS_HZ = 100 → 1 tick = 10 ms → 500 ms = 50 ticks' },
    { at: at('y3'), text: 'rounds down: pdMS_TO_TICKS(5) = 0 → vTaskDelay(0) doesn\'t wait' },
    { at: at('y4'), text: 'task = a running program · blocked = asleep until the time is up' },
    { at: at('y4b'), text: 'the processor is free for other work, and the pin holds its level by itself' },
    { at: at('y5'), text: 'no delay → nothing else gets a turn → the task watchdog warns after 5 s' },
    { at: at('y6'), text: 'and the pin flips too fast to see → the LED looks dimmer, not off' },
  ] as Caption[],
};

// ── 9. second knob: current ───────────────────────────────────────────────

export const CURRENT = {
  views: {
    knob: at('k1'),
    budget: at('k3'),
  },
  knob: {
    code: w('k1', 'code'),
    resistor: w('k1', 'resistor'),
    bright: w('k1', 'bright'),
    r220: at('k2'),
    ma6: w('k2', 'milliamps', 0, -0.5),
    r1k: w('k2', 'kilo'),
    ma13: w('k2', 'milliamps', 1, -0.8),
    dimmer: w('k2', 'dimmer'),
  },
  budget: {
    signal: w('k3', 'signal'),
    def20: w('k3', 'milliamps', 0, -0.6),
    max40: w('k3', 'most', 0, -0.8),
    motor: at('k4'),
    far: w('k4', 'far'),
    transistor: w('k4', 'transistor'),
    load: w('k4', 'motor', 1),
  },
  captions: [
    { at: at('k1'), text: 'code → on or off · resistor → how much current → how bright' },
    { at: at('k2'), text: '220 Ω ≈ 5.9 mA · 1 kΩ (1000 Ω) ≈ 1.3 mA → dimmer' },
    { at: at('k3'), text: 'a pin sends a signal, it isn\'t a power supply: ~20 mA by default, ~40 mA at most' },
    { at: at('k4'), text: 'a motor needs far more → the pin switches a transistor (a small electronic switch), the transistor switches the motor' },
  ] as Caption[],
};

// ── 10. payoff ─────────────────────────────────────────────────────────────

const PAY_LINE = w('x1', 'That');
export const PAYOFF = {
  output: w('x1', 'output'),
  level: w('x1', 'level'),
  line: PAY_LINE,
  recap: [
    { at: PAY_LINE + 0.86, k: 'gpio_reset_pin(pin)', v: 'a known starting point' },
    { at: PAY_LINE + 1.21, k: 'gpio_set_direction(pin, GPIO_MODE_OUTPUT)', v: 'the pin drives its wire' },
    { at: PAY_LINE + 1.56, k: 'gpio_set_level(pin, 1)', v: 'the pin holds it · returns ESP_OK' },
    { at: PAY_LINE + 1.91, k: 'vTaskDelay(pdMS_TO_TICKS(ms))', v: 'ticks · the processor is free' },
    { at: PAY_LINE + 2.26, k: 'HIGH or LOW', v: 'nothing in between' },
  ],
  next: w('x2', 'Next'),
};

// ── voiceover ──────────────────────────────────────────────────────────────

/** `text` is the script as written; `say` is what the TTS reads, if different; `pause` the silence before it */
export type VoLine = { id: string; scene: SceneId; at: number; text: string; say?: string; pause?: number };
export const VOICE = 'chatterbox:mair';
const L = (id: string, scene: SceneId, text: string, o: { say?: string; pause?: number } = {}): VoLine => ({ id, scene, at: at(id), text, ...o });

export const VO: VoLine[] = [
  // 1 · problem: the want, and the first try
  L('p1', 'problem', "Let's say you want your code to switch on an LED, which is a small light.", { pause: 0.6 }),
  L('p2', 'problem', "The LED is wired to one of the chip's pins. A pin is a metal leg of the chip, and it's how your code reaches the outside world. This one is called GPIO 2.", { say: "The LED is wired to one of the chip's pins. A pin is a metal leg of the chip, and it's how your code reaches the outside world. This one is called G P I O two.", pause: 0.6 }),
  L('p2b', 'problem', 'The obvious first try is a single line: gpio_set_level, with the pin, and a one for on.', { say: 'The obvious first try is a single line: G P I O set level, with the pin, and a one for on.', pause: 0.5 }),
  L('p3', 'problem', 'Flash it onto the board, and the call returns ESP_OK. Every ESP-IDF call hands back a result like this when it is done, and ESP_OK means it found nothing wrong.', { say: 'Flash it onto the board, and the call returns E S P OK. Every ESP-IDF call hands back a result like this when it is done, and E S P OK means it found nothing wrong.', pause: 0.7 }),
  L('p3b', 'problem', "So there's no error at all, but the LED stays dark.", { pause: 0.4 }),
  L('p4', 'problem', "That's because at reset, the moment the chip starts up, every pin is only listening: it reads what's on its wire, but it doesn't push anything onto it.", { pause: 0.8 }),
  L('p4b', 'problem', 'To light the LED, the pin has to drive the wire: push it high itself. Until it is allowed to drive, setting the level changes nothing.', { pause: 0.4 }),
  L('p5', 'problem', 'So how do you make a pin switch something on?', { pause: 0.7 }),
  // 2 · answer, on the same picture
  L('a1', 'answer', 'It takes two steps.'),
  L('a1b', 'answer', 'First, you make the pin an output, so it drives its wire instead of only listening to it.', { pause: 0.5 }),
  L('a1c', 'answer', 'Then you set its level: one for high, zero for low. The level is simply which of the two the pin is at.', { pause: 0.5 }),
  L('a1d', 'answer', 'With a one, the pin goes high, and the LED lights.', { pause: 0.4 }),
  L('a2', 'answer', 'A pin that can do this is called a GPIO: a general-purpose input/output pin.', { say: 'A pin that can do this is called a G P I O: a general purpose input output pin.', pause: 0.8 }),
  L('a2b', 'answer', 'Output means it can drive its wire, input means it can listen to it, and general purpose means your code decides which.', { pause: 0.5 }),
  // 3 · circuit
  L('c1', 'circuit', "Before the code, let's look at the circuit. A circuit is the complete loop that electricity flows round."),
  L('c1b', 'circuit', 'This one runs from GPIO 2 on the module, through a resistor, into the long leg of the LED, and out of the short leg to ground.', { say: 'This one runs from G P I O two on the module, through a resistor, into the long leg of the LED, and out of the short leg to ground.', pause: 0.5 }),
  L('c1c', 'circuit', "The module is the metal-lidded part that holds the chip, and ground is the circuit's zero-volt point, where the loop ends.", { pause: 0.4 }),
  L('c1d', 'circuit', 'The resistor is a part that holds back the flow. This one is two hundred and twenty ohms, and ohms measure how much it holds back.', { pause: 0.5 }),
  L('c2', 'circuit', 'When the pin is high, it sits at about three point three volts. Volts measure how hard the pin pushes.', { pause: 0.7 }),
  L('c2b', 'circuit', 'That push drives current, the flow of electricity, out of the pin, through the resistor and the LED, to ground, and the LED lights.', { pause: 0.5 }),
  L('c3', 'circuit', "Here's the same loop drawn as a schematic, which means with symbols instead of the real parts.", { pause: 0.8 }),
  L('c3b', 'circuit', 'The LED uses up about two volts of the three point three, which leaves one point three volts across the resistor.', { pause: 0.5 }),
  L('c3c', 'circuit', 'One point three volts across two hundred and twenty ohms gives about six milliamps, and milliamps measure how much current flows.', { pause: 0.5 }),
  L('c4', 'circuit', 'So why GPIO 2, and not just any pin? Pins thirty-four to thirty-nine can only be inputs: they listen, but they can\'t drive. Pins six to eleven are wired to the flash chip, where your program is stored. And pins one and three carry the serial line that flashes your program and prints the log.', { say: 'So why G P I O two, and not just any pin? Pins thirty-four to thirty-nine can only be inputs: they listen, but they can\'t drive. Pins six to eleven are wired to the flash chip, where your program is stored. And pins one and three carry the serial line that flashes your program and prints the log.', pause: 0.8 }),
  L('c5', 'circuit', 'GPIO 2 is also a strapping pin: the chip reads it at reset to decide how to boot, that is, how to start up. Wired to ground through the LED, it stays low, and low is safe for both booting and flashing.', { say: 'G P I O two is also a strapping pin: the chip reads it at reset to decide how to boot, that is, how to start up. Wired to ground through the LED, it stays low, and low is safe for both booting and flashing.', pause: 0.7 }),
  L('c6', 'circuit', 'Many boards already have an LED on GPIO 2, but not all of them, so check yours.', { say: 'Many boards already have an LED on G P I O two, but not all of them, so check yours.', pause: 0.6 }),
  // 4 · gpio_reset_pin
  L('r1', 'reset', "Now for the code. In app_main, where your program starts, the first call is gpio_reset_pin. It takes one argument, the value inside the brackets, and that's the pin.", { say: "Now for the code. In app main, where your program starts, the first call is G P I O reset pin. It takes one argument, the value inside the brackets, and that's the pin." }),
  L('r1b', 'reset', 'LED here is just a name: at the top of the file, we defined LED as GPIO_NUM_2.', { say: 'LED here is just a name: at the top of the file, we defined LED as G P I O num two.', pause: 0.4 }),
  L('r2', 'reset', "That's the GPIO number, not where the pin sits on the module. On the WROOM module, GPIO 2 is the twenty-fourth pin, and its label says IO2.", { say: "That's the G P I O number, not where the pin sits on the module. On the Wroom module, G P I O two is the twenty-fourth pin, and its label says I O two.", pause: 0.6 }),
  L('r3', 'reset', 'The ESP32 has thirty-four GPIO pins, and twenty-eight of them can be outputs.', { say: 'The ESP32 has thirty-four G P I O pins, and twenty-eight of them can be outputs.', pause: 0.6 }),
  L('r4', 'reset', 'Resetting puts the pin back to a known starting point, whatever it was doing before: a plain GPIO pin, not listening and not driving.', { say: 'Resetting puts the pin back to a known starting point, whatever it was doing before: a plain G P I O pin, not listening and not driving.', pause: 0.7 }),
  L('r4b', 'reset', "It also switches on a weak pull-up: a large resistor inside the chip that gently holds the pin high, so it isn't left floating, drifting somewhere between high and low.", { pause: 0.7 }),
  // 5 · gpio_set_direction
  L('s1', 'direction', 'Next, gpio_set_direction makes the pin an output. It takes two arguments: the pin, and the mode, which is what the pin does: output, input, or both.', { say: 'Next, G P I O set direction makes the pin an output. It takes two arguments: the pin, and the mode, which is what the pin does: output, input, or both.' }),
  L('s2', 'direction', "GPIO_MODE_OUTPUT switches the pin's output on. Until now, the pin wasn't driving anything. Now it can drive the wire high or low.", { say: "G P I O mode output switches the pin's output on. Until now, the pin wasn't driving anything. Now it can drive the wire high or low.", pause: 0.7 }),
  L('s3', 'direction', "It's output only, though: the pin drives its wire, but it no longer listens to it. If you ever need both at once, there's GPIO_MODE_INPUT_OUTPUT.", { say: "It's output only, though: the pin drives its wire, but it no longer listens to it. If you ever need both at once, there's G P I O mode input output.", pause: 0.7 }),
  L('s4', 'direction', "What if you try this on a pin that can't drive, like thirty-four? It prints an error in the log, and returns ESP_ERR_INVALID_ARG, which means one of the arguments was wrong.", { say: "What if you try this on a pin that can't drive, like thirty-four? It prints an error in the log, and returns E S P error invalid arg, which means one of the arguments was wrong.", pause: 0.8 }),
  L('s5', 'direction', 'ESP_ERROR_CHECK is a wrapper you put around a call. It checks the result for you, and if the result is not ESP_OK, it prints where the problem is and stops the program, instead of letting the mistake slip by.', { say: 'E S P error check is a wrapper you put around a call. It checks the result for you, and if the result is not E S P OK, it prints where the problem is and stops the program, instead of letting the mistake slip by.', pause: 0.5 }),
  L('s6', 'direction', 'One more detail: nobody promises which level the pin starts at the moment its output switches on. If that matters, call gpio_set_level first. The pin remembers the level, and starts there as soon as it becomes an output.', { say: 'One more detail: nobody promises which level the pin starts at the moment its output switches on. If that matters, call G P I O set level first. The pin remembers the level, and starts there as soon as it becomes an output.', pause: 0.8 }),
  // 6 · gpio_set_level
  L('d1', 'write', 'Then gpio_set_level sets the level. It takes two arguments: the pin, and the level, which is one for high and zero for low.', { say: 'Then G P I O set level sets the level. It takes two arguments: the pin, and the level, which is one for high and zero for low.' }),
  L('d2', 'write', 'A one drives the pin to three point three volts, and the LED lights. A zero pulls it to zero volts, and the LED goes dark.', { pause: 0.7 }),
  L('d3', 'write', "High is always close to three point three volts, and low is always close to zero. Those are the only two levels a digital output gives you, and that's what digital means: two levels, with nothing in between.", { pause: 0.7 }),
  L('d4', 'write', 'The level is a whole number. Zero is low, and any number that isn\'t zero counts as high.', { pause: 0.6 }),
  L('d5', 'write', "And the call doesn't wait. gpio_set_level sets the pin, returns ESP_OK, and comes straight back. The pin then holds that level on its own, until you set it again.", { say: "And the call doesn't wait. G P I O set level sets the pin, returns E S P OK, and comes straight back. The pin then holds that level on its own, until you set it again.", pause: 0.7 }),
  // 7 · blink
  L('b1', 'blink', 'Put it all together, and you get a blinking LED.'),
  L('b1b', 'blink', 'In app_main, you reset the pin, and make it an output.', { say: 'In app main, you reset the pin, and make it an output.', pause: 0.5 }),
  L('b1c', 'blink', 'Then, forever: set it high, wait half a second, set it low, wait half a second.', { say: 'Then, forever. Set it high. Wait half a second. Set it low. Wait half a second.', pause: 0.6 }),
  L('b2', 'blink', 'The LED turns on and off about once a second, for as long as the board has power.', { pause: 0.6 }),
  // 8 · vTaskDelay
  L('y1', 'delay', 'To wait, you ask FreeRTOS, the small operating system inside ESP-IDF that runs your program. You call vTaskDelay, with the time converted by pdMS_TO_TICKS.', { say: 'To wait, you ask Free R-TOS, the small operating system inside ESP-IDF that runs your program. You call V-Task Delay, with the time converted by P D M S to ticks.' }),
  L('y2', 'delay', 'FreeRTOS counts time in ticks. By default, it ticks a hundred times every second, so one tick is ten milliseconds, and five hundred milliseconds is fifty ticks.', { say: 'Free R-TOS counts time in ticks. By default, it ticks a hundred times every second, so one tick is ten milliseconds, and five hundred milliseconds is fifty ticks.', pause: 0.7 }),
  L('y3', 'delay', "The conversion rounds down. If you ask for five milliseconds, you get zero ticks, and a delay of zero doesn't wait at all.", { pause: 0.7 }),
  L('y4', 'delay', "FreeRTOS calls a running program a task, so app_main is your task. While it waits, it's blocked: FreeRTOS puts it to sleep until the time is up.", { say: "Free R-TOS calls a running program a task, so app main is your task. While it waits, it's blocked: Free R-TOS puts it to sleep until the time is up.", pause: 0.7 }),
  L('y4b', 'delay', 'That leaves the processor free for other work, and the pin keeps its level by itself, because nothing has to keep holding it high.', { pause: 0.5 }),
  L('y5', 'delay', "If you take the delays out, your loop never sleeps, so nothing else ever gets a turn. After five seconds, the task watchdog complains: that's a check built into ESP-IDF that warns you when that happens.", { pause: 0.7 }),
  L('y6', 'delay', 'And the pin flips far too fast to see, so the LED just looks dimmer, not off.', { pause: 0.5 }),
  // 9 · current
  L('k1', 'current', 'Your code decides whether the LED is on or off. The resistor decides how much current flows, and so how bright it is.'),
  L('k2', 'current', "With two hundred and twenty ohms, you get about six milliamps. With one kilohm, that's a thousand ohms, you get about one point three milliamps, and the LED is dimmer.", { say: "With two hundred and twenty ohms, you get about six milliamps. With one kilo-ohm, that's a thousand ohms, you get about one point three milliamps, and the LED is dimmer.", pause: 0.6 }),
  L('k3', 'current', 'But remember, a pin is there to send a signal, on or off, not to power things. By default, it can deliver about twenty milliamps, and about forty at most.', { pause: 0.8 }),
  L('k4', 'current', 'A motor, or a long strip of LEDs, needs far more than that. For those, the pin switches a transistor, a small electronic switch that can handle the big current, and the transistor switches the motor.', { pause: 0.6 }),
  // 10 · payoff
  L('x1', 'payoff', "So: make the pin an output, then set its level. That's GPIO.", { say: "So, make the pin an output, then set its level. That's G P I O." }),
  L('x2', 'payoff', 'Next up: GPIO input, where your code reads a button.', { say: 'Next up: G P I O input, where your code reads a button.', pause: 1.2 }),
];
