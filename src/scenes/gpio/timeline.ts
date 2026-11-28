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
export const VO_AT: Record<string, number> = {"p1":0.6,"p2":4.98,"p2b":15.26,"p3":21.98,"p3b":33.94,"p4":37.84,"p4b":46.96,"p5":56.04,"a1":0.5,"a1b":2.28,"a1c":7.88,"a1d":14.34,"a2":18.28,"a2b":24.36,"c1":0.5,"c1b":7.68,"c1c":17.28,"c1d":24.92,"c2":33.74,"c2b":40.62,"c3":49.42,"c3b":54.86,"c3c":61.04,"c4":68.54,"c5":87.58,"c6":101.5,"r1":0.5,"r1b":11.62,"r2":18.8,"r3":30,"r4":36.18,"r4b":45.18,"s1":0.5,"s2":11.72,"s3":20.76,"s4":30.7,"s5":42.86,"s6":56.4,"d1":0.5,"d2":8.98,"d3":17,"d4":29.1,"d5":35.3,"b1":0.5,"b1b":3.38,"b1c":7.1,"b2":12.52,"y1":0.5,"y2":13.78,"y3":24.38,"y4":31.4,"y4b":40.82,"y5":48.38,"y6":61.2,"k1":0.5,"k2":8.7,"k3":19.92,"k4":31.12,"x1":0.5,"x2":6.8};
export const SCENE_DUR: Record<string, number> = {"problem":61.42,"answer":32.54,"circuit":109.3,"reset":57.1,"direction":72.04,"write":48.26,"blink":20.46,"delay":67.96,"current":45.32,"payoff":15.38};
export const VO_WORDS: Record<string, [string, number][]> = {
  p1: [["Let's",0],["say",0.34],["you",0.46],["want",0.62],["your",0.78],["code",0.92],["to",1.18],["switch",1.38],["on",1.66],["an",1.84],["LED,",1.98],["which",2.68],["is",2.92],["a",3.04],["small",3.16],["light.",3.44]],
  p2: [["The",0],["LED",0.18],["is",0.46],["wired",0.74],["to",1.08],["one",1.38],["of",1.52],["the",1.64],["chip's",1.72],["pins.",2.2],["A",3.06],["pin",3.16],["is",3.34],["a",3.48],["metal",3.62],["leg",3.8],["of",4],["the",4.14],["chip",4.24],["and",4.46],["is",4.88],["how",5],["your",5.16],["code",5.32],["reaches",5.68],["the",6],["outside",6.22],["world.",6.54],["This",7.5],["one",7.64],["is",7.78],["called",7.94],["GPIO2.",8.22]],
  p2b: [["The",0],["obvious",0.18],["first",0.46],["try",0.76],["is",1.06],["a",1.28],["single",1.48],["line",1.7],["GPIO",2.02],["said",3.26],["level",3.48],["with",3.8],["a",4.26],["pin",4.42],["and",4.62],["the",5.04],["1",5.14],["for",5.44],["ON.",5.78]],
  p3: [["Flash",0],["it",0.24],["onto",0.42],["the",0.58],["board",0.78],["and",0.96],["the",1.2],["call",1.4],["returns",1.62],["ESPOK.",2.22],["Every",4.28],["ESP",4.54],["-IDF",5.02],["call",5.6],["hands",5.88],["back",6.46],["a",6.72],["result",6.88],["like",7.22],["this",7.58],["when",7.92],["it",8.18],["is",8.26],["done",8.42],["and",8.7],["ESPOK",9.14],["means",9.98],["it",10.46],["found",10.72],["nothing",10.98],["wrong.",11.32]],
  p3b: [["So",0],["there's",0.2],["no",0.48],["error",0.7],["at",1],["all,",1.2],["but",1.68],["the",1.8],["LED",1.92],["stays",2.22],["dark.",2.68]],
  p4: [["That's",0],["because,",0.32],["at",0.84],["reset,",1],["the",1.78],["moment",1.86],["the",2.12],["chip",2.32],["starts",2.52],["up,",2.88],["every",3.28],["pin",3.52],["is",3.84],["only",4.04],["listening,",4.4],["it",4.96],["reads",5.04],["what's",5.46],["on",5.78],["its",5.86],["wire,",6.02],["but",6.82],["it",7.04],["doesn't",7.18],["push",7.54],["anything",7.72],["onto",8.18],["it.",8.52]],
  p4b: [["To",0],["light",0.24],["the",0.44],["LED,",0.68],["the",1.58],["pin",1.72],["has",1.86],["to",2.04],["drive",2.24],["the",2.48],["wire.",2.64],["Push",3.44],["it",3.6],["high",3.8],["itself.",4.02],["Until",4.98],["it",5.26],["is",5.42],["allowed",5.54],["to",5.82],["drive,",6.04],["setting",6.86],["the",7.08],["level",7.34],["changes",7.56],["nothing.",8.02]],
  p5: [["So,",0],["how",0.88],["do",0.98],["you",1.08],["make",1.2],["a",1.38],["pin",1.5],["switch",1.74],["something",2.04],["on?",2.44]],
  a1: [["It",0],["takes",0.16],["two",0.5],["steps.",0.86]],
  a1b: [["First,",0],["you",0.78],["make",0.94],["the",1.1],["pen",1.26],["an",1.46],["output",1.6],["so",1.98],["it",2.58],["drives",2.7],["its",3.04],["wire",3.2],["instead",3.54],["of",3.98],["only",4.18],["listening",4.36],["to",4.72],["it.",4.94]],
  a1c: [["Then",0],["you",0.24],["set",0.4],["his",0.56],["level,",0.72],["1",1.32],["for",1.44],["high,",1.62],["0",2.22],["for",2.4],["low.",2.6],["The",3.2],["level",3.42],["is",3.64],["simply",3.88],["which",4.22],["of",4.56],["the",4.86],["two",5.02],["the",5.26],["pin",5.5],["is",5.66],["at.",5.8]],
  a1d: [["With",0],["a",0.2],["1,",0.3],["the",0.94],["pen",1.06],["goes",1.24],["high",1.5],["and",1.84],["the",2.28],["LED",2.42],["lights.",2.74]],
  a2: [["A",0],["pin",0.18],["that",0.36],["can",0.52],["do",0.68],["this",0.9],["is",1.12],["called",1.38],["a",1.68],["GPIO,",1.9],["a",3.52],["general",3.72],["-purpose",4],["input",4.4],["-output",4.82],["pin.",5.2]],
  a2b: [["Output",0],["means",0.4],["it",0.74],["can",0.84],["drive",0.98],["its",1.18],["wire,",1.36],["input",2.02],["means",2.28],["it",2.58],["can",2.7],["listen",2.86],["to",3.08],["it,",3.3],["and",3.92],["general",4],["purpose",4.28],["means",4.6],["your",4.98],["code",5.16],["decides",5.42],["which.",5.88]],
  c1: [["Before",0],["the",0.34],["code,",0.56],["let's",1.38],["look",1.6],["at",1.74],["the",1.92],["circuit.",2.08],["A",3.04],["circuit",3.22],["is",3.52],["the",3.76],["complete",3.96],["loop",4.3],["that",4.7],["electricity",5.18],["flows",5.72],["round.",6.3]],
  c1b: [["This",0],["one",0.24],["runs",0.42],["from",0.74],["GPIO2",1.14],["on",2.66],["the",2.9],["module,",3.04],["through",3.86],["resistor,",4.1],["into",5.24],["the",5.46],["long",5.68],["leg",5.88],["of",6.16],["the",6.48],["LED",6.62],["and",6.98],["out",7.58],["of",7.8],["the",7.92],["short",8.04],["leg",8.28],["to",8.56],["ground.",8.86]],
  c1c: [["The",0],["module",0.2],["is",0.54],["the",0.76],["metal",0.92],["-lidded",1.24],["part",1.58],["that",1.92],["holds",2.38],["the",2.74],["chip,",2.98],["and",3.74],["ground",3.8],["is",4.12],["the",4.34],["circuit's",4.56],["0V",5.14],["point",5.6],["where",6.02],["the",6.4],["loop",6.54],["ends.",6.72]],
  c1d: [["The",0],["resistor",0.2],["is",0.62],["a",0.84],["part",1.1],["that",1.42],["holds",1.82],["back",2.18],["the",2.5],["flow.",2.84],["This",3.8],["one",3.96],["is",4.14],["220",4.3],["ohms",5.08],["and",5.58],["ohms",6.06],["measure",6.54],["how",6.88],["much",7.14],["it",7.38],["holds",7.48],["back.",7.76]],
  c2: [["When",0],["the",0.18],["pin",0.32],["is",0.48],["high",0.66],["it",1.1],["sits",1.68],["at",1.96],["about",2.12],["3",2.32],[".3",2.64],["volts.",3.14],["Volts",4.5],["measure",4.76],["how",5.06],["hard",5.34],["the",5.64],["pin",5.8],["pushes.",5.98]],
  c2b: [["that",0],["push",0.22],["drives",0.52],["current,",0.9],["the",1.56],["flow",1.66],["of",1.88],["electricity,",2.08],["out",2.98],["of",3.24],["the",3.4],["pin",3.5],["through",3.74],["the",4.22],["resistor",4.4],["and",4.76],["the",5.04],["LED",5.18],["to",5.54],["ground",6.12],["and",6.54],["the",7.06],["LED",7.2],["lights.",7.58]],
  c3: [["Here's",0],["the",0.32],["same",0.44],["loop",0.66],["drawn",1],["as",1.3],["a",1.46],["schematic,",1.58],["which",2.56],["means",2.66],["with",2.96],["symbols",3.22],["instead",3.66],["of",4.06],["the",4.22],["real",4.32],["parts.",4.5]],
  c3b: [["The",0],["LED",0.18],["uses",0.48],["up",0.86],["about",1.06],["2",1.28],["volts",1.54],["of",1.84],["the",2],["3",2.08],[".3,",2.34],["which",3.18],["leaves",3.36],["1",3.56],[".3",3.84],["volts",4.28],["across",4.64],["the",5.08],["resistor.",5.3]],
  c3c: [["1",0],[".3",0.26],["volts",0.78],["across",1.1],["220",1.44],["ohms",2.06],["gives",2.64],["about",2.92],["6",3.24],["milliamps,",3.66],["and",4.7],["milliamps",4.76],["measure",5.2],["how",5.52],["much",5.76],["current",5.96],["flows.",6.28]],
  c4: [["So",0],["why",0.24],["GPIO2",0.52],["and",1.66],["not",1.92],["just",2.14],["any",2.4],["pin?",2.7],["Pins",3.54],["34",3.76],["to",4.32],["39",4.6],["can",5.06],["only",5.36],["be",5.64],["inputs.",5.88],["They",6.72],["listen,",6.82],["but",7.36],["they",7.56],["can't",7.7],["drive.",7.98],["Pins",9.12],["6",9.32],["to",9.52],["11",9.68],["are",9.96],["wired",10.18],["to",10.58],["the",10.9],["flash",11.08],["chip",11.3],["where",11.58],["your",12.08],["program",12.24],["is",12.62],["stored,",12.82],["and",13.86],["pins",13.94],["1",14.2],["and",14.42],["3",14.54],["carry",14.86],["the",15.24],["serial",15.44],["line",15.76],["that",16.08],["flashes",16.24],["your",16.52],["program",16.76],["and",17.22],["prints",17.64],["the",17.9],["log.",18.1]],
  c5: [["GPIO2",0.52],["is",1],["also",1.24],["a",1.6],["strapping",1.84],["pin.",2.28],["The",3.06],["chip",3.16],["reads",3.36],["it",3.6],["at",3.8],["reset",3.94],["to",4.22],["decide",4.64],["how",4.98],["to",5.18],["boot,",5.32],["that",5.9],["is,",5.94],["how",6.44],["to",6.5],["start",6.66],["up.",6.9],["Wire",8.02],["to",8.14],["ground",8.3],["through",8.56],["the",8.8],["LED,",8.96],["it",9.84],["stays",9.92],["low,",10.24],["and",11.12],["low",11.18],["is",11.36],["safe",11.56],["for",11.78],["both",12.02],["booting",12.16],["and",12.72],["flashing.",12.94]],
  c6: [["Many",0],["boards",0.28],["already",0.64],["have",1.08],["an",1.36],["LED",1.5],["on",1.88],["GPIO2,",2.2],["but",3.64],["not",3.9],["all",4.12],["of",4.38],["them,",4.5],["so",4.9],["check",5.06],["yours.",5.32]],
  r1: [["Now",0],["for",0.18],["the",0.34],["code.",0.44],["In",1.24],["AtMain,",1.32],["where",1.92],["your",2.04],["program",2.2],["starts,",2.48],["the",3.36],["first",3.5],["call",3.76],["is",4.04],["GPIOResetPin.",4.28],["It",6.62],["takes",6.86],["one",7.06],["argument,",7.28],["the",8.12],["value",8.34],["inside",8.58],["the",8.92],["brackets,",9.12],["and",9.98],["that's",10.2],["the",10.42],["pin.",10.54]],
  r1b: [["LED",0],["here",0.46],["is",0.74],["just",0.92],["a",1.12],["name.",1.26],["At",2.1],["the",2.2],["top",2.34],["of",2.46],["the",2.58],["file",2.7],["we",3.02],["defined",3.3],["LED",3.74],["as",4.24],["GPIO",4.7],["num2.",5.64]],
  r2: [["That's",0],["the",0.36],["GPIO",0.46],["number,",1.22],["not",2.14],["where",2.52],["the",2.74],["pin",2.9],["sits",3.1],["on",3.48],["the",3.68],["module.",3.8],["On",4.76],["the",4.88],["Roo",5.02],["module,",5.12],["GPIO2",6.34],["is",7.02],["the",7.46],["24th",7.64],["pin,",8.24],["and",8.9],["its",9],["label",9.12],["says",9.4],["I02.",9.74]],
  r3: [["The",0],["ESP32",0.18],["has",0.9],["34",1.28],["GPIO",1.9],["pins",2.68],["and",3.26],["28",3.86],["of",4.3],["them",4.52],["can",4.66],["be",4.88],["outputs.",5.1]],
  r4: [["Resetting",0.06],["puts",0.58],["the",0.8],["pin",1],["back",1.18],["to",1.44],["a",1.64],["known",1.76],["starting",1.96],["point,",2.34],["whatever",3.1],["it",3.36],["was",3.54],["doing",3.7],["before,",3.9],["a",4.7],["plain",4.82],["GPIO",5.12],["pin,",5.86],["not",6.82],["listening",7.08],["and",7.48],["not",7.78],["driving.",7.94]],
  r4b: [["It",0],["also",0.16],["switches",0.44],["on",0.8],["a",1.08],["weak",1.22],["pull",1.38],["-up,",1.66],["a",2.18],["large",2.34],["resistor",2.62],["inside",3.04],["the",3.42],["chip",3.64],["that",3.84],["gently",4.3],["holds",4.66],["the",5.1],["pin",5.32],["high,",5.54],["so",6.42],["it",6.6],["isn't",6.74],["left",7.02],["floating,",7.18],["drifting",8.18],["somewhere",8.52],["between",8.9],["high",9.28],["and",9.62],["low.",9.86]],
  s1: [["Next,",0],["GPIO",0.86],["Set",1.28],["Direction",1.84],["makes",2.3],["the",3],["pin",3.22],["an",3.34],["output.",3.5],["It",4.4],["takes",4.54],["two",4.78],["arguments,",5.1],["the",6],["pin",6.08],["and",6.4],["the",6.66],["mode,",6.78],["which",7.52],["is",7.64],["what",7.76],["the",7.9],["pin",8.02],["does,",8.24],["output,",8.96],["input,",9.56],["or",10.18],["both.",10.28]],
  s2: [["GPIO",0.14],["mode",0.68],["output",1.22],["switches",1.66],["the",2.06],["pin's",2.28],["output",2.66],["on.",2.9],["Until",3.66],["now,",3.88],["the",4.52],["pin",4.58],["wasn't",4.74],["driving",5.04],["anything.",5.34],["Now",6.32],["it",6.54],["can",6.7],["drive",6.82],["the",7.1],["wire",7.24],["high",7.48],["or",7.84],["low.",8.08]],
  s3: [["It's",0],["output",0.34],["only",0.62],["though,",0.98],["the",1.62],["pin",1.7],["drives",1.88],["its",2.22],["wire,",2.4],["but",3.06],["it",3.18],["no",3.32],["longer",3.56],["listens",3.82],["to",4.14],["it.",4.4],["If",4.96],["you",5.12],["ever",5.26],["need",5.44],["both",5.62],["at",5.9],["once,",6.08],["there's",6.84],["GPIO",7.02],["Mode",7.66],["Input",8.38],["Output.",8.8]],
  s4: [["What",0],["if",0.24],["you",0.46],["try",0.64],["this",0.84],["on",1],["a",1.24],["pin",1.48],["that",1.76],["can't",2.22],["drive,",2.6],["like",3.3],["34?",3.54],["It",4.88],["prints",5.04],["an",5.32],["error",5.58],["in",5.78],["the",6],["log",6.16],["and",6.36],["returns",6.92],["ESP",7.4],["error",8.12],["invalid",8.42],["arg,",8.94],["which",9.88],["means",10.06],["one",10.36],["of",10.56],["the",10.66],["arguments",10.78],["was",11.16],["wrong.",11.42]],
  s5: [["ESP",0.28],["Error",0.76],["Check",1.16],["is",1.42],["a",1.9],["wrapper",2.1],["you",2.32],["put",2.54],["around",2.74],["a",3.06],["call.",3.24],["It",3.96],["checks",4],["the",4.24],["result",4.4],["for",4.66],["you",4.92],["and",5.14],["if",5.52],["the",5.64],["result",5.78],["is",6.06],["not",6.26],["ESP",6.46],["OK,",7.1],["it",8.02],["prints",8.16],["where",8.48],["the",8.66],["problem",8.84],["is",9.06],["and",9.36],["stops",9.66],["the",9.98],["program",10.22],["instead",10.6],["of",11.32],["letting",11.54],["the",11.74],["mistake",11.92],["slip",12.22],["by.",12.46]],
  s6: [["One",0],["more",0.22],["detail.",0.42],["Nobe",1.38],["promises",1.56],["which",2.08],["level",2.46],["the",2.82],["pin",3.04],["starts",3.16],["at",3.62],["the",3.84],["moment",3.96],["its",4.22],["output",4.46],["switches",4.84],["on.",5.22],["If",5.82],["that",5.98],["matters,",6.14],["call",7],["GPIO",7.18],["set",8],["level",8.66],["first.",8.96],["The",9.82],["pin",10],["remembers",10.18],["the",10.6],["level",10.8],["and",11.04],["starts",11.48],["there",11.86],["as",12.14],["soon",12.38],["as",12.56],["it",12.7],["becomes",12.82],["an",13.16],["output.",13.36]],
  d1: [["Then",0],["GPIO",0.3],["set",0.98],["level",1.7],["sets",1.94],["the",2.22],["level.",2.42],["It",2.98],["takes",3.22],["two",3.44],["arguments,",3.64],["the",4.52],["pin",4.68],["and",4.92],["the",5.42],["level,",5.6],["which",5.94],["is",6.04],["one",6.18],["for",6.38],["high",6.56],["and",6.84],["zero",7.12],["for",7.36],["low.",7.56]],
  d2: [["A",0],["1",0.16],["drives",0.32],["the",0.62],["bin",0.78],["to",0.94],["3",1.12],[".3",1.32],["volts",1.76],["and",2.06],["the",2.6],["LED",2.76],["lights.",3.12],["A",4.14],["0",4.28],["pulls",4.54],["it",4.86],["to",4.98],["0",5.12],["volts",5.36],["and",5.68],["the",6.14],["LED",6.28],["goes",6.64],["dark.",6.92]],
  d3: [["High",0],["is",0.3],["always",0.6],["close",0.88],["to",1.22],["3",1.44],[".3",1.72],["volts,",2.2],["and",3.16],["low",3.24],["is",3.5],["always",3.84],["close",4.08],["to",4.34],["zero.",4.56],["Those",5.42],["are",5.6],["the",5.72],["only",5.82],["two",6],["levels",6.26],["a",6.56],["digital",6.8],["output",7.06],["gives",7.36],["you,",7.64],["and",8.3],["that's",8.4],["what",8.62],["digital",8.76],["means,",9.06],["two",9.8],["levels",9.92],["with",10.3],["nothing",10.74],["in",11.04],["between.",11.24]],
  d4: [["The",0],["level",0.2],["is",0.44],["a",0.64],["whole",0.82],["number.",1],["Zero",2.08],["is",2.26],["low",2.48],["and",2.72],["any",3.14],["number",3.38],["that",3.64],["isn't",3.82],["zero",4.16],["counts",4.38],["as",4.86],["high.",5.18]],
  d5: [["And",0],["the",0.2],["call",0.34],["doesn't",0.6],["wait.",1.02],["GPIO",1.8],["set",2.36],["level",3.06],["sets",3.38],["the",3.68],["pin,",3.9],["returns",4.56],["ESP",4.92],["OK,",5.44],["and",6.24],["comes",6.36],["straight",6.54],["back.",6.84],["The",7.72],["pin",7.86],["then",8.06],["holds",8.24],["that",8.56],["level",8.78],["on",9.08],["its",9.34],["own",9.5],["until",9.78],["you",10.36],["set",10.58],["it",10.8],["again.",10.9]],
  b1: [["Put",0],["it",0.18],["all",0.3],["together",0.42],["and",0.78],["you",1.24],["get",1.36],["a",1.48],["blinking",1.66],["LED.",1.98]],
  b1b: [["In",0],["AppMain,",0.24],["you",1.04],["reset",1.16],["the",1.52],["pin",1.76],["and",2],["make",2.44],["it",2.62],["an",2.74],["output.",2.84]],
  b1c: [["Then,",0],["forever.",0.64],["Set",1.3],["it",1.38],["high.",1.56],["Wait",2.22],["half",2.3],["a",2.52],["second.",2.68],["Set",3.22],["it",3.46],["low.",3.62],["Wait",4.14],["half",4.24],["a",4.44],["second.",4.6]],
  b2: [["The",0],["LED",0.18],["turns",0.48],["on",0.84],["and",1.02],["off",1.14],["about",1.34],["once",1.56],["a",1.8],["second,",2],["for",2.52],["as",2.68],["long",2.8],["as",3],["the",3.18],["board",3.28],["has",3.46],["power.",3.64]],
  y1: [["When",0],["you",0.22],["want",0.36],["to",0.52],["wait,",0.7],["you",1.3],["ask",1.4],["FreeRTOS,",1.62],["the",2.82],["small",2.94],["operating",3.32],["system",3.78],["inside",4.28],["ESP",4.84],["-IDF",5.4],["that",6.1],["runs",6.34],["your",6.58],["program.",6.82],["You",7.8],["call",7.84],["VTasksDelay,",8.12],["with",9.6],["the",9.8],["time",9.92],["converted",10.2],["by",10.68],["PDMS",10.9],["to",11.74],["Tix.",12.12]],
  y2: [["FreeRTOS",0],["counts",0.58],["time",0.94],["in",1.3],["ticks.",1.52],["By",2.5],["default",2.64],["it",3.02],["ticks",3.58],["100",3.8],["times",4.12],["every",4.52],["second,",4.74],["so",5.68],["one",5.72],["tick",5.96],["is",6.18],["10",6.38],["milliseconds",6.66],["and",7.12],["500",7.9],["milliseconds",8.34],["is",8.92],["50",9.3],["ticks.",9.56]],
  y3: [["The",0],["conversion",0.18],["rounds",0.6],["down.",0.98],["If",1.58],["you",1.72],["ask",1.82],["for",1.92],["five",2.1],["milliseconds,",2.3],["you",3.36],["get",3.42],["zero",3.58],["ticks",3.8],["and",4.1],["a",4.6],["delay",4.72],["of",4.96],["zero",5.14],["doesn't",5.42],["wait",5.82],["at",5.98],["all.",6.14]],
  y4: [["FreeRTOS",0.04],["calls",0.52],["a",0.82],["running",0.98],["program",1.18],["a",1.6],["task,",1.86],["so",2.66],["at",2.8],["main",3.14],["is",3.36],["your",3.62],["task.",3.78],["While",4.76],["it",4.88],["waits,",5.02],["it's",5.48],["blocked.",5.7],["FreeRTOS",6.58],["puts",7.06],["it",7.3],["to",7.44],["sleep",7.54],["until",7.82],["the",8.22],["time",8.4],["is",8.6],["up.",8.72]],
  y4b: [["That",0],["leaves",0.22],["the",0.54],["processor",0.72],["free",1.14],["for",1.48],["other",1.76],["work",1.94],["and",2.22],["the",2.66],["pin",2.8],["keeps",3],["its",3.32],["level",3.52],["by",3.76],["itself",4],["because",4.44],["nothing",5.14],["has",5.52],["to",5.76],["keep",5.94],["holding",6.1],["it",6.42],["high.",6.58]],
  y5: [["If",0],["you",0.2],["take",0.36],["the",0.58],["delays",0.76],["out,",1.04],["your",1.8],["loop",1.98],["never",2.16],["sleeps,",2.42],["so",3.22],["nothing",3.34],["else",3.66],["ever",3.92],["gets",4.2],["a",4.44],["turn.",4.62],["After",5.46],["five",5.68],["seconds,",5.94],["the",6.7],["task",6.82],["watchdog",7.1],["complains.",7.6],["That's",8.6],["a",8.78],["check",8.84],["built",9.08],["into",9.32],["ESP",9.64],["-IDF",10.38],["that",11.02],["warns",11.18],["you",11.42],["when",11.6],["that",11.74],["happens.",11.94]],
  y6: [["and",0],["the",0.2],["pin",0.34],["flips",0.5],["far",0.72],["too",1.04],["fast",1.26],["to",1.58],["see,",1.74],["so",2.3],["the",2.6],["LED",2.76],["just",3.02],["looks",3.3],["dimmer,",3.58],["not",4.28],["off.",4.38]],
  k1: [["Your",0],["code",0.2],["decides",0.52],["whether",1.06],["the",1.34],["LED",1.58],["is",1.94],["on",2.3],["or",2.54],["off.",2.72],["The",3.6],["resistor",3.8],["decides",4.22],["how",4.8],["much",5.1],["current",5.32],["flows,",5.64],["and",6.44],["so",6.56],["how",6.72],["bright",6.94],["it",7.22],["is.",7.36]],
  k2: [["With",0],["the",0.22],["220",0.34],["ohm",0.94],["resistor",1.26],["you",1.66],["get",2.26],["about",2.44],["6",2.72],["milliamps.",3.1],["With",4.16],["1",4.3],["kilo",4.52],["ohm,",5.02],["that's",5.5],["a",5.76],["thousand",5.76],["ohms,",6.08],["you",6.76],["get",6.84],["about",7],["1",7.32],[".3",7.6],["milliamps",8.12],["and",8.66],["the",9.22],["LED",9.38],["is",9.76],["dimmer.",10.1]],
  k3: [["But",0],["remember,",0.18],["a",1.14],["pin",1.16],["is",1.4],["there",1.6],["to",1.84],["send",2.06],["a",2.22],["signal,",2.36],["on",3.22],["or",3.42],["off,",3.7],["not",4.36],["to",4.56],["power",4.74],["things.",5],["By",6.02],["default,",6.2],["it",6.96],["can",7],["deliver",7.16],["about",7.48],["20",7.92],["milliamps,",8.44],["and",9.28],["about",9.44],["40",9.64],["at",10.1],["most.",10.24]],
  k4: [["A",0],["motor,",0.16],["or",0.86],["a",1],["long",1.18],["strip",1.36],["of",1.66],["LEDs,",1.88],["needs",2.76],["far",3],["more",3.3],["than",3.56],["that.",3.7],["For",4.52],["those,",4.68],["the",5.22],["pin",5.28],["switches",5.52],["a",5.9],["transistor,",6.24],["a",7.14],["small",7.24],["electronic",7.56],["switch",8.12],["that",8.54],["can",8.94],["handle",9.08],["the",9.38],["big",9.56],["current,",9.76],["and",10.54],["the",10.6],["transistor",10.74],["switches",11.2],["the",11.7],["motor.",11.94]],
  x1: [["So,",0],["make",0.92],["the",1.02],["pin",1.18],["an",1.36],["output,",1.52],["then",2.22],["set",2.36],["its",2.62],["level.",2.84],["That's",3.82],["GPIO.",4.3]],
  x2: [["Next",0],["up,",0.24],["GPIO",0.92],["input,",1.44],["where",2.38],["your",2.6],["code",2.72],["reads",2.98],["a",3.2],["button.",3.36]],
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
  L('y1', 'delay', 'When you want to wait, you ask FreeRTOS, the small operating system inside ESP-IDF that runs your program. You call vTaskDelay, with the time converted by pdMS_TO_TICKS.', { say: 'When you want to wait, you ask Free R-TOS, the small operating system inside ESP-IDF that runs your program. You call V-Task Delay, with the time converted by P D M S to ticks.' }),
  L('y2', 'delay', 'FreeRTOS counts time in ticks. By default, it ticks a hundred times every second, so one tick is ten milliseconds, and five hundred milliseconds is fifty ticks.', { say: 'Free R-TOS counts time in ticks. By default, it ticks a hundred times every second, so one tick is ten milliseconds, and five hundred milliseconds is fifty ticks.', pause: 0.7 }),
  L('y3', 'delay', "The conversion rounds down. If you ask for five milliseconds, you get zero ticks, and a delay of zero doesn't wait at all.", { pause: 0.7 }),
  L('y4', 'delay', "FreeRTOS calls a running program a task, so app_main is your task. While it waits, it's blocked: FreeRTOS puts it to sleep until the time is up.", { say: "Free R-TOS calls a running program a task, so app main is your task. While it waits, it's blocked: Free R-TOS puts it to sleep until the time is up.", pause: 0.7 }),
  L('y4b', 'delay', 'That leaves the processor free for other work, and the pin keeps its level by itself, because nothing has to keep holding it high.', { pause: 0.5 }),
  L('y5', 'delay', "If you take the delays out, your loop never sleeps, so nothing else ever gets a turn. After five seconds, the task watchdog complains: that's a check built into ESP-IDF that warns you when that happens.", { pause: 0.7 }),
  L('y6', 'delay', 'And the pin flips far too fast to see, so the LED just looks dimmer, not off.', { pause: 0.5 }),
  // 9 · current
  L('k1', 'current', 'Your code decides whether the LED is on or off. The resistor decides how much current flows, and so how bright it is.'),
  L('k2', 'current', "With the two hundred and twenty ohm resistor, you get about six milliamps. With one kilohm, that's a thousand ohms, you get about one point three milliamps, and the LED is dimmer.", { say: "With the two hundred and twenty ohm resistor, you get about six milliamps. With one kilo-ohm, that's a thousand ohms, you get about one point three milliamps, and the LED is dimmer.", pause: 0.6 }),
  L('k3', 'current', 'But remember, a pin is there to send a signal, on or off, not to power things. By default, it can deliver about twenty milliamps, and about forty at most.', { pause: 0.8 }),
  L('k4', 'current', 'A motor, or a long strip of LEDs, needs far more than that. For those, the pin switches a transistor, a small electronic switch that can handle the big current, and the transistor switches the motor.', { pause: 0.6 }),
  // 10 · payoff
  L('x1', 'payoff', "So: make the pin an output, then set its level. That's GPIO.", { say: "So, make the pin an output, then set its level. That's G P I O." }),
  L('x2', 'payoff', 'Next up: GPIO input, where your code reads a button.', { say: 'Next up: G P I O input, where your code reads a button.', pause: 1.2 }),
];
