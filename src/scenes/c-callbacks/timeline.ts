/**
 * C primer: callbacks — the timeline. Single source of truth for picture AND sound.
 * PURE ESP-IDF: app_main, driver/gpio.h, esp_system.h, ESP_LOGI, vTaskDelay. No Arduino.
 *
 *   problem (the LED lines inside watch_button: it works, but the button code is tied to your
 *   LED) → answer (a garage calls you back → the intro's picture → "callback") → program (the
 *   button code calls on_press / on_long_press; your toggle and blink; app_main hands them over)
 *   → call (watch_button(BUTTON, toggle, blink, &led): a name without brackets is an address; the
 *   call and the return; the same log) → type (typedef void (*press_cb_t)(void *arg);) → arg
 *   (void *: your data, handed back; led_t *led = arg; the same button code with a counter) →
 *   espidf (esp_register_shutdown_handler(say_goodbye)) → mistakes (brackets · a wrong signature ·
 *   a callback that blocks) → payoff ("Next up: Components and the registry")
 *
 * Every time below is SCENE-RELATIVE. Every cue is `w(line, word)` from the generated block
 * (`node scripts/vo-plan.ts c-callbacks`). Every log line, address and build error is real
 * output of ./lab in QEMU (ESP-IDF v6.1); see ./FACTS.md.
 *
 * Import-free on purpose (type-only imports are erased): Node runs it as-is.
 */
import type { Caption } from '../../components/pwm';

export type SceneId = 'problem' | 'answer' | 'program' | 'call' | 'type' | 'arg' | 'espidf' | 'mistakes' | 'payoff';

export const FPS = 30;
export const SECTION = '2-core-skills';
/** Position in its module (intro = 0); prefixes the files in out/<section>/. */
export const NUMBER = 3;

// ── generated: VO plan (node scripts/vo-plan.ts c-callbacks) — do not edit by hand ──
export const VO_AT: Record<string, number> = {"p1":0.8,"p2":10.66,"p3":19.56,"p4":28.86,"p5":40.5,"p6":48.14,"p7":53.52,"p8":63.14,"p9":67.74,"a1":0.8,"a2":7.06,"a3":13.2,"a4":20.7,"a5":26.98,"c1":0.6,"c2":10.2,"c3":18.24,"c4":28.74,"k1":0.6,"k2":12.12,"k3":19.42,"k4":28.56,"k5":36.9,"k6":49.12,"t1":0.6,"t2":9.32,"t3":20.22,"t4":31.5,"g1":0.9,"g2":12.04,"g3":23.3,"g4":30.96,"g5":46.2,"g6":57.1,"g7":67.34,"e1":0.6,"e2":12.26,"e3":22.34,"e4":34.86,"e5":41.72,"e6":52.98,"m1":0.8,"m1b":11.8,"m2":19.48,"m2b":27.32,"m3":37.02,"m3b":49.82,"m3c":57.4,"x1":0.6,"x2":11.54};
export const SCENE_DUR: Record<string, number> = {"problem":73.62,"answer":38.5,"program":41.32,"call":60.26,"type":40.92,"arg":79.78,"espidf":63.76,"mistakes":65.98,"payoff":19.36};
export const VO_WORDS: Record<string, [string, number][]> = {
  p1: [["Let's",0],["say",0.34],["you",0.46],["want",0.62],["the",0.78],["button",0.94],["from",1.2],["basic",1.5],["GPIO",1.96],["to",2.84],["do",3.6],["two",3.8],["things.",4.08],["A",5.02],["short",5.2],["press",5.46],["switches",5.72],["the",6.08],["LED",6.26],["on",6.68],["or",6.98],["off,",7.08],["and",7.72],["a",7.88],["long",8.04],["press",8.26],["makes",8.56],["it",8.86],["blink.",9.02]],
  p2: [["and",0],["you",0.2],["want",0.34],["the",0.54],["code",0.72],["that",1.02],["tells",1.5],["a",1.76],["short",1.98],["press",2.24],["from",2.6],["a",3.12],["long",3.34],["one",3.5],["in",3.7],["a",3.82],["function",3.98],["of",4.2],["its",4.38],["own,",4.52],["called",5.24],["watch",5.38],["button,",5.68],["so",6.4],["that",6.62],["you",6.76],["only",6.94],["write",7.3],["it",7.6],["once.",7.82]],
  p3: [["The",0],["obvious",0.18],["first",0.46],["try",0.78],["is",1.08],["to",1.28],["put",1.42],["your",1.56],["LED",1.72],["lines",2.06],["straight",2.44],["into",2.78],["watch",3.14],["button.",3.38],["On",4.16],["a",4.34],["long",4.5],["press",4.72],["it",5.02],["blinks",5.4],["the",5.68],["LED",5.9],["and",6.22],["on",6.74],["a",6.86],["short",7],["press",7.2],["it",7.52],["switches",7.88],["it.",8.24]],
  p4: [["Its",0],["loop",0.22],["adds",0.48],["10",0.84],["to",1.18],["a",1.4],["variable",1.56],["called",1.86],["held",2.26],["every",2.5],["10",2.82],["milliseconds,",3.14],["so",4.26],["held",4.32],["is",4.66],["how",4.88],["long",5.12],["the",5.38],["button",5.58],["has",5.78],["been",5.96],["down.",6.18],["When",7.08],["held",7.22],["reaches",7.44],["a",7.72],["thousand,",7.96],["which",8.64],["is",8.78],["one",8.94],["second,",9.1],["that's",9.88],["a",10.18],["long",10.34],["press.",10.5]],
  p5: [["Let's",0],["run",0.38],["it",0.52],["and",0.74],["press",1.2],["the",1.46],["button",1.66],["a",1.86],["few",2.04],["times.",2.18]],
  p6: [["It",0],["works!",0.18],["The",1.02],["short",1.12],["presses",1.34],["switch",1.66],["the",1.92],["LED,",2.16],["and",3.02],["the",3.32],["long",3.46],["press",3.62],["blinks",3.9],["it.",4.24]],
  p7: [["But",0],["now,",0.18],["the",0.7],["button",0.76],["code",1],["is",1.26],["full",1.48],["of",1.7],["your",1.86],["LED",2],["code.",2.28],["A",3.2],["program",3.3],["that",3.6],["wants",3.8],["a",4],["long",4.18],["press",4.34],["to",4.66],["do",4.86],["something",5],["else",5.32],["needs",5.58],["its",5.9],["own",6.08],["copy",6.3],["of",6.58],["watch",6.78],["button,",6.96],["with",7.68],["different",7.96],["lines",8.3],["inside.",8.66]],
  p8: [["And",0],["if",0.18],["someone",0.28],["else",0.5],["wrote",0.7],["the",0.88],["button",1.06],["code,",1.3],["you",1.98],["can't",2.08],["put",2.38],["your",2.5],["lines",2.66],["in",2.96],["it",3.12],["at",3.32],["all.",3.46]],
  p9: [["So",0],["how",0.2],["can",0.4],["the",0.58],["button",0.7],["code",0.96],["run",1.26],["your",1.54],["code",1.76],["without",2.16],["your",2.66],["code",2.92],["inside",3.22],["it?",3.6]],
  a1: [["Think",0],["of",0.2],["a",0.34],["garage,",0.42],["fixing",1.1],["your",1.34],["car.",1.58],["You",2.3],["leave",2.42],["your",2.54],["phone",2.72],["number",2.92],["and",3.24],["ask",3.54],["them",3.8],["to",3.98],["call",4.12],["you",4.28],["back",4.48],["when",4.68],["the",4.92],["car",5.04],["is",5.24],["ready.",5.42]],
  a2: [["The",0],["garage",0.18],["doesn't",0.48],["need",1.02],["to",1.16],["know",1.38],["what",1.6],["you'll",1.8],["do",2.06],["next.",2.2],["When",3.06],["the",3.18],["car",3.34],["is",3.52],["ready,",3.68],["it",4.08],["just",4.2],["calls",4.38],["the",4.76],["number.",4.98]],
  a3: [["Code",0],["can",0.24],["work",0.48],["the",0.68],["same",0.86],["way.",1.1],["You",1.74],["keep",1.82],["your",2.06],["LED",2.24],["lines",2.58],["in",2.98],["a",3.16],["function",3.3],["of",3.56],["your",3.72],["own",3.84],["and",4.16],["hand",4.62],["that",4.92],["function",5.16],["over",5.54],["to",5.9],["the",6.12],["button",6.26],["code.",6.52]],
  a4: [["When",0],["a",0.2],["long",0.36],["press",0.52],["happens,",0.76],["the",1.64],["button",1.7],["code",1.94],["runs",2.2],["your",2.58],["function,",2.78],["and",3.94],["then",3.98],["it",4.1],["carries",4.24],["on",4.46],["watching",4.7],["the",5],["button.",5.16]],
  a5: [["That's",0],["called",0.34],["a",0.52],["callback",0.7],["because",1.06],["the",1.66],["other",1.88],["code",2],["calls",2.3],["you",2.62],["back.",2.8],["A",3.52],["callback",3.66],["is",4.04],["a",4.32],["function",4.52],["of",4.74],["yours",4.96],["that",5.2],["you",5.7],["hand",5.86],["over",6.14],["so",6.5],["other",7.02],["code",7.28],["can",7.6],["run",7.8],["it",8],["when",8.18],["something",8.32],["happens.",8.7]],
  c1: [["Here's",0],["the",0.3],["program",0.44],["with",0.74],["callbacks.",0.96],["On",1.98],["the",2.08],["right",2.2],["the",2.38],["button",2.58],["code",2.82],["has",3.14],["lost",3.6],["your",3.92],["LED",4.14],["lines.",4.48],["Where",5.52],["they",5.68],["were,",5.82],["it",6.46],["now",6.66],["calls",6.82],["on",7.14],["long",7.34],["press",7.56],["and",7.9],["on",8.44],["press.",8.66]],
  c2: [["Those",0],["two",0.26],["are",0.5],["new",0.68],["arguments",1],["of",1.56],["watch",1.94],["button.",2.26],["They're",2.96],["the",3.28],["functions",3.38],["it",3.8],["has",4],["been",4.14],["handed.",4.32],["There's",5.22],["a",5.48],["third",5.6],["new",5.86],["one",6.1],["called",6.32],["ARG.",6.7]],
  c3: [["On",0],["the",0.2],["left",0.38],["is",0.64],["your",1],["code.",1.16],["The",2.2],["LED",2.28],["lines",2.6],["live",3.12],["in",3.62],["two",3.78],["functions",4.02],["of",4.54],["your",4.74],["own.",4.88],["Toggle",6.04],["for",6.24],["a",6.96],["short",7.14],["press",7.32],["and",7.68],["blink",8.28],["for",8.58],["a",9.22],["long",9.4],["one.",9.6]],
  c4: [["the",0],["app",0.32],["main",0.56],["function",0.84],["at",1.32],["the",1.52],["bottom",1.66],["hands",1.92],["toggle",2.68],["and",3.06],["blink",3.34],["to",3.54],["watch",3.76],["button",3.94],["together",4.34],["with",4.98],["the",5.44],["address",5.66],["of",6],["LED",6.32],["which",6.8],["holds",7.48],["the",7.9],["LEDs",8.16],["pin",8.58],["and",9.08],["whether",9.84],["it's",10.06],["on",10.34]],
  k1: [["Let's",0],["look",0.36],["at",0.48],["that",0.64],["call.",0.8],["It",1.6],["hands",1.72],["watch",2.02],["button",2.32],["four",2.6],["things,",2.92],["the",3.84],["button's",3.94],["pin,",4.42],["toggle",5.22],["for",5.56],["a",5.82],["short",6],["press,",6.14],["blink",6.92],["for",7.2],["a",7.48],["long",7.6],["press,",7.82],["and",8.3],["the",8.86],["address",9.32],["of",9.86],["LED.",10.28]],
  k2: [["Notice",0],["that",0.28],["toggle",0.56],["and",0.92],["blink",1.3],["have",1.58],["no",1.84],["brackets",2],["after",2.36],["them.",2.72],["In",3.52],["C,",3.64],["a",4.32],["function's",4.44],["name",4.94],["on",5.1],["its",5.28],["own",5.44],["is",5.78],["its",6.2],["address.",6.36]],
  k3: [["Like",0],["a",0.24],["variable,",0.42],["a",1.2],["function",1.28],["lives",1.54],["in",1.84],["memory.",2.08],["Its",2.86],["instructions",2.92],["are",3.4],["stored",3.64],["in",3.86],["Flash,",4.02],["with",4.7],["the",4.84],["rest",4.94],["of",5.08],["your",5.24],["program,",5.38],["and",6.22],["the",6.28],["name",6.42],["toggle",6.66],["stands",6.96],["for",7.38],["where",7.64],["they",7.8],["start.",7.96]],
  k4: [["With",0],["brackets,",0.2],["toggle",1.1],["runs",1.26],["right",1.64],["now.",1.88],["Without",2.78],["them",2.98],["you're",3.28],["handing",3.64],["over",3.9],["its",4.2],["address,",4.46],["like",5.32],["a",5.56],["phone",5.7],["number",5.9],["that",6.2],["hasn't",6.54],["been",6.84],["dialed",6.98],["yet.",7.38]],
  k5: [["Watch",0],["button",0.4],["keeps",0.66],["the",1.26],["two",1.48],["addresses.",1.78],["When",3.16],["you",3.28],["let",3.42],["go",3.58],["after",3.84],["a",4.2],["short",4.38],["press,",4.56],["it",5.16],["calls",5.2],["on",5.54],["press,",5.8],["which",6.4],["runs",6.76],["toggle.",7.04],["When",8.1],["toggle",8.26],["returns,",8.54],["watch",9.64],["button",9.78],["carries",10.12],["on",10.64],["with",10.9],["its",11.08],["loop.",11.24]],
  k6: [["Same",0],["presses",0.3],["as",0.64],["before,",0.86],["and",1.68],["the",1.72],["log",1.86],["is",1.98],["the",2.16],["same,",2.28],["line",2.88],["for",3.18],["line,",3.36],["but",4.1],["this",4.3],["time",4.46],["the",4.76],["button",5.16],["code",5.4],["doesn't",5.7],["contain",6.12],["a",6.48],["single",6.72],["line",7.02],["about",7.32],["your",7.58],["LED.",7.78]],
  t1: [["Watch",0],["button",0.38],["also",0.74],["has",1.54],["to",1.86],["say",2.04],["what",2.24],["kind",2.48],["of",2.84],["function",3.06],["it",3.38],["can",3.56],["call.",3.72],["That's",4.4],["what",4.62],["the",4.74],["type",4.86],["diff",5.1],["line",5.4],["at",5.74],["the",6.16],["top",6.3],["of",6.44],["the",6.62],["button",6.74],["code",6.94],["does.",7.26]],
  t2: [["Read",0],["it",0.24],["from",0.4],["the",0.6],["name",0.72],["outwards.",0.96],["Press",2.1],["CBT",2.28],["is",2.98],["a",3.18],["pointer",3.4],["to",3.62],["a",3.9],["function.",4.06],["The",5.04],["function",5.18],["takes",5.5],["one",5.82],["argument,",6.08],["a",7.08],["void",7.2],["pointer",7.4],["called",7.8],["arg,",8.14],["and",8.94],["that",9.06],["returns",9.18],["nothing.",9.64]],
  t3: [["TypeDef",0],["gives",0.44],["that",0.72],["type",0.9],["a",1.24],["name,",1.36],["the",1.94],["way",2.04],["GPIO",2.2],["config",3.02],["T",3.54],["names",4.06],["a",4.68],["struct.",4.88],["The",6.46],["CB",6.56],["in",7.02],["the",7.34],["name",7.46],["is",7.64],["short",7.84],["for",8.02],["callback",8.28],["and",8.66],["the",9.22],["T",9.36],["means",9.52],["it's",9.82],["a",10.08],["type.",10.22]],
  t4: [["Every",0],["function",0.34],["you",0.74],["hand",0.98],["over",1.34],["has",1.62],["to",1.86],["match",2.08],["it.",2.32],["It",2.82],["returns",2.94],["nothing",3.32],["and",3.7],["takes",4.22],["one",4.5],["void",4.8],["pointer.",5.06],["Toggle",6.06],["and",6.22],["blink",6.56],["both",6.8],["do.",7.12]],
  g1: [["So",0],["what",0.2],["is",0.38],["AAG",0.6],["for?",0.94],["Toggle",1.9],["needs",2.12],["to",2.58],["know",2.78],["which",2.96],["pin",3.16],["the",3.42],["LED",3.62],["is",3.88],["on",4.12],["and",4.36],["whether",4.7],["it's",4.86],["on",5.12],["right",5.22],["now.",5.4],["Those",6.7],["live",6.9],["in",7.2],["LED,",7.56],["a",8.4],["struct",8.56],["inside",8.96],["AppMain.",9.88]],
  g2: [["But",0],["WatchButton",0.18],["is",0.68],["written",0.88],["once",1.1],["for",1.44],["any",1.8],["program,",1.96],["so",2.76],["it",2.94],["can't",3.04],["know",3.36],["what",3.66],["an",4.08],["LEDT",4.24],["is.",4.86],["Instead,",5.8],["it",6.4],["takes",6.48],["your",6.68],["data",6.86],["as",7.2],["a",7.44],["void",7.64],["pointer,",7.84],["which",8.68],["is",8.84],["an",8.98],["address",9.14],["with",9.44],["no",9.66],["type",9.92],["attached.",10.22]],
  g3: [["And",0],["watch",0.22],["button",0.48],["never",0.86],["looks",1.52],["inside.",1.76],["It",2.66],["keeps",2.74],["the",3.04],["address",3.26],["and",3.62],["hands",4.12],["it",4.5],["back",4.66],["to",4.8],["your",4.98],["function",5.12],["every",5.5],["time",6.02],["it",6.26],["calls",6.4],["it.",6.64]],
  g4: [["Inside",0],["toggle,",0.44],["the",1.06],["first",1.14],["line",1.38],["turns",1.64],["ARG",2.02],["back",2.46],["into",2.82],["a",3.18],["pointer",3.42],["to",3.62],["your",3.86],["struct.",4],["LEDT",5.12],["star",5.8],["LED",6.34],["equals",7],["ARG.",8],["From",9.3],["then",9.64],["on,",9.9],["LED",10.38],["arrow",10.6],["ON",10.94],["is",11.3],["the",11.66],["LED's",11.86],["state,",12.44],["as",13.32],["in",13.44],["the",13.58],["pointers",13.76],["video.",13.98]],
  g5: [["A",0],["void",0.22],["pointer",0.44],["can",0.78],["point",0.96],["at",1.2],["anything,",1.4],["so",2.24],["another",2.52],["program",2.98],["can",3.38],["use",3.62],["the",3.78],["same",3.96],["watch",4.18],["button",4.42],["with",4.76],["a",5.14],["counter.",5.32],["A",6.38],["short",6.52],["press",6.8],["counts",7.04],["and",7.44],["a",7.96],["long",8.18],["press",8.4],["resets",8.7],["the",9.34],["count",9.52],["to",9.74],["zero.",9.98]],
  g6: [["Here,",0],["arg",0.74],["is",0.78],["the",1],["address",1.22],["of",1.6],["presses,",1.96],["an",2.7],["int,",2.84],["run",3.62],["it,",3.78],["and",4.22],["the",4.4],["log",4.56],["counts",4.78],["the",5.18],["presses,",5.4],["and",5.94],["after",6.32],["the",6.76],["long",6.98],["press",7.22],["it",7.52],["starts",7.92],["again",8.3],["from",8.62],["zero.",8.92]],
  g7: [["Watch",0],["button",0.36],["itself",0.72],["didn't",1.14],["change",1.56],["at",1.86],["all.",2.02],["That's",2.34],["why",2.5],["ESP",2.64],["-IDF",3.12],["calls",4.04],["that",4.54],["take",4.78],["a",5.02],["callback",5.18],["often",5.56],["take",6],["a",6.58],["void",6.78],["pointer",6.96],["as",7.34],["well.",7.54],["It",8.3],["carries",8.4],["your",8.74],["data",8.96],["to",9.28],["your",9.54],["function.",9.68]],
  e1: [["ESP",0],["-IDF",0.46],["takes",0.98],["callbacks",1.24],["too.",1.7],["One",2.54],["of",2.66],["the",2.78],["simplest",2.94],["is",3.32],["ESP",3.6],["register",4.14],["shutdown",4.68],["handler.",5.16],["You",6.12],["hand",6.32],["it",6.54],["a",6.64],["function",6.78],["and",7.14],["ESP",7.62],["-IDF",8.06],["runs",8.58],["it",8.84],["just",9.12],["before",9.52],["the",9.86],["chip",10.06],["restarts.",10.24]],
  e2: [["Its",0],["type",0.24],["is",0.54],["in",0.74],["ESPSystem",0.98],[".h,",2.38],["and",3.34],["it",3.62],["reads",3.76],["like",4],["yours.",4.26],["Shutdown",5.16],["handler",5.46],["T",5.9],["is",6.22],["a",6.46],["pointer",6.64],["to",6.78],["a",7],["function",7.16],["that",7.42],["takes",7.64],["nothing",7.84],["and",8.16],["returns",8.58],["nothing.",8.96]],
  e3: [["So",0],["SayGoodbye",0.22],["takes",0.82],["no",1.2],["arguments.",1.42],["Here",2.56],["it",2.68],["just",2.9],["logs",3.12],["one",3.44],["last",3.82],["line.",4.14],["App",5.08],["main",5.26],["hands",5.64],["it",6.06],["over,",6.2],["waits",6.86],["three",7.1],["seconds,",7.42],["and",8.36],["then",8.44],["calls",8.56],["ESPRestart,",8.9],["which",10.54],["restarts",10.68],["the",11.34],["chip.",11.54]],
  e4: [["Run",0],["it",0.18],["and",0.36],["ESP",0.74],["restart",1.22],["runs",1.74],["say",2.02],["goodbye",2.28],["first.",2.5],["You",3.6],["see",3.72],["goodbye",3.9],["and",4.28],["then",4.9],["the",5.02],["chip",5.16],["starts",5.32],["up",5.64],["again.",5.8]],
  e5: [["It",0],["returns",0.18],["an",0.56],["ESP",0.84],["error",1.5],["T,",1.86],["so",2.54],["you",2.68],["wrap",2.82],["it",3.06],["in",3.2],["ESP",3.36],["error",4.22],["check.",4.5],["ESP",5.38],["-IDF",5.94],["has",6.76],["room",7.22],["for",7.44],["five",7.64],["of",7.92],["these",8.1],["functions",8.26],["and",8.7],["it",9.2],["won't",9.34],["take",9.62],["the",9.76],["same",9.92],["one",10.14],["twice.",10.36]],
  e6: [["and",0],["ESP",0.3],["-IDF",1.06],["only",2.1],["runs",2.68],["them",2.96],["when",3.16],["your",3.36],["code",3.52],["calls",3.8],["ESP",4.32],["restart.",5.02],["After",6.28],["a",6.54],["crash,",6.74],["the",7.48],["chip",7.54],["restarts",7.74],["without",8.26],["them.",8.54]],
  m1: [["Here",0],["are",0.2],["three",0.36],["mistakes",0.54],["people",1],["make",1.32],["with",1.56],["callbacks.",1.8],["The",2.96],["first",3.02],["is",3.3],["adding",3.54],["brackets.",3.82],["Say",4.96],["goodbye",5.1],["with",5.34],["brackets,",5.56],["calls",6.5],["the",6.76],["function",6.96],["right",7.28],["there,",7.56],["and",8.18],["hands",8.36],["over",8.64],["what",8.9],["it",9.08],["returns,",9.18],["which",9.86],["is",10],["nothing.",10.14]],
  m1b: [["So",0],["the",0.22],["build",0.42],["stops",0.62],["in",1.14],["valid",1.54],["use",1.78],["of",2.04],["void",2.24],["expression.",2.44],["Take",3.66],["the",3.84],["brackets",4],["off",4.28],["and",4.62],["you",5.08],["hand",5.2],["over",5.5],["the",5.72],["function",5.88],["itself.",6.18]],
  m2: [["The",0],["second",0.2],["is",0.46],["a",0.62],["function",0.8],["that",1.04],["doesn't",1.26],["match",1.54],["the",1.72],["type.",1.9],["Let's",2.74],["say",2.96],["toggle",3.1],["takes",3.42],["a",4],["pointer",4.22],["to",4.42],["an",4.64],["LEDT",4.82],["instead",5.64],["of",6.24],["a",6.42],["void",6.6],["pointer.",6.78]],
  m2b: [["The",0],["build",0.2],["stops",0.42],["at",0.76],["the",1],["Call",1.16],["to",1.36],["Watch",1.58],["button,",1.78],["incompatible",2.5],["pointer",3.14],["type.",3.62],["The",4.4],["fix",4.5],["is",4.76],["to",4.98],["take",5.16],["a",5.32],["void",5.52],["pointer",5.7],["and",6.1],["turn",6.6],["it",6.82],["back",6.98],["inside,",7.18],["as",8.08],["before.",8.32]],
  m3: [["The",0],["third",0.2],["one",0.48],["builds",0.68],["without",1.06],["a",1.36],["complaint.",1.56],["Make",2.44],["blink's",2.62],["delay",3.06],["five",3.3],["seconds",3.76],["instead",4.22],["of",4.58],["a",4.76],["fifth",4.88],["of",5.14],["a",5.3],["second",5.48],["and",5.76],["press",6.24],["the",6.48],["button",6.72],["during",6.94],["the",7.32],["delay.",7.5]],
  m3b: [["Nothing",0],["happens.",0.34],["The",1.48],["button",1.64],["code",1.84],["is",2.12],["stuck",2.3],["inside",2.5],["Blink,",2.88],["so",3.56],["it",3.66],["can't",3.8],["look",4.08],["at",4.2],["the",4.36],["button",4.48],["and",4.7],["that",5.28],["press",5.44],["is",5.8],["lost.",6.06]],
  m3c: [["So",0],["keep",0.2],["a",0.42],["callback",0.58],["short.",0.9],["Do",2.02],["the",2.1],["quick",2.28],["part,",2.46],["and",3.26],["return,",3.38],["so",4.2],["the",4.44],["code",4.62],["that",4.78],["called",4.94],["you",5.2],["can",5.38],["carry",5.58],["on.",5.94]],
  x1: [["So,",0],["a",0.84],["function's",0.92],["name",1.42],["is",1.6],["its",1.88],["address.",2.1],["You",3.22],["hand",3.3],["it",3.46],["over,",3.6],["and",4.18],["the",4.3],["other",4.42],["code",4.58],["calls",4.88],["it",5.18],["back",5.36],["when",5.56],["something",5.82],["happens,",6.14],["with",6.92],["your",7.1],["data",7.28],["in",7.6],["ARG.",8.04],["That's",9.1],["a",9.38],["callback!",9.44]],
  x2: [["Next",0],["up,",0.26],["components",0.86],["and",1.32],["the",1.92],["registry.",2.04]],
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

export const TAIL: Record<string, number> = { problem: 2.0, answer: 2.4, program: 2.0, call: 3.0, type: 2.0, arg: 2.4, espidf: 2.0, mistakes: 2.4, payoff: 5.4 };
const dur = (id: string, fallback: number) => SCENE_DUR[id] ?? fallback;
export const SCENES: { id: SceneId; dur: number }[] = (
  [
    ['problem', 70],
    ['answer', 45],
    ['program', 40],
    ['call', 60],
    ['type', 40],
    ['arg', 70],
    ['espidf', 55],
    ['mistakes', 70],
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
export const CCB_FRAMES = Math.round(SECONDS * FPS);

// ── shared numbers (FACTS.md, lab/logs) ────────────────────────────────────

export const BUTTON_PIN = 18;
export const LED_PIN = 2;
/** lab v7: where toggle's and blink's instructions start (flash), and where led lives */
export const ADDR_TOGGLE = 0x400d6048;
export const ADDR_BLINK = 0x400d6070;
export const ADDR_LED = 0x3ffb4810;
export const hex = (n: number) => `0x${n.toString(16).padStart(8, '0')}`;

// the programs as shown (lab/main/main.c)

/** the first try (lab variant 1): your LED lines inside the button code */
export const CODE_TRY = [
  'void watch_button(gpio_num_t pin)',
  '{',
  '    gpio_reset_pin(pin);',
  '    gpio_set_direction(pin, GPIO_MODE_INPUT);',
  '    gpio_set_pull_mode(pin, GPIO_PULLUP_ONLY);',
  '    int held = 0, led = 0;',
  '    while (1) {',
  '        if (gpio_get_level(pin) == 0) {',
  '            held = held + 10;',
  '            if (held == 1000) {',
  '                ESP_LOGI(TAG, "long press: blink");',
  '                gpio_set_level(LED, 1 - led);',
  '                vTaskDelay(pdMS_TO_TICKS(200));',
  '                gpio_set_level(LED, led);',
  '            }',
  '        } else if (held > 0) {',
  '            if (held < 1000) {',
  '                led = 1 - led;',
  '                gpio_set_level(LED, led);',
  '                ESP_LOGI(TAG, "short press: LED %d", led);',
  '            }',
  '            held = 0;',
  '        }',
  '        vTaskDelay(pdMS_TO_TICKS(10));',
  '    }',
  '}',
];
export const TRY = { fn: 0, held: 5, add: 8, long: 9, ledLong: [10, 11, 12, 13], short: 16, ledShort: [17, 18, 19] };
export const TRY_LED = [...TRY.ledLong, ...TRY.ledShort];

/** the button code with callbacks (lab variants 0, 2, 5, 6) */
export const CODE_BTN = [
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
export const BTN = { typedef: 0, sig: [2, 3], long: 13, short: 17 };

/** your code (lab variant 0) */
export const CODE_MINE = [
  'typedef struct {',
  '    gpio_num_t pin;',
  '    int on;',
  '} led_t;',
  '',
  'void toggle(void *arg)',
  '{',
  '    led_t *led = arg;',
  '    led->on = 1 - led->on;',
  '    gpio_set_level(led->pin, led->on);',
  '    ESP_LOGI(TAG, "short press: LED %d", led->on);',
  '}',
  '',
  'void blink(void *arg)',
  '{',
  '    led_t *led = arg;',
  '    ESP_LOGI(TAG, "long press: blink");',
  '    gpio_set_level(led->pin, 1 - led->on);',
  '    vTaskDelay(pdMS_TO_TICKS(200));',
  '    gpio_set_level(led->pin, led->on);',
  '}',
  '',
  'void app_main(void)',
  '{',
  '    led_t led = { .pin = LED, .on = 0 };',
  '    gpio_reset_pin(LED);',
  '    gpio_set_direction(LED, GPIO_MODE_OUTPUT);',
  '    watch_button(BUTTON, toggle, blink, &led);',
  '}',
];
export const MINE = { struct: [0, 1, 2, 3], toggle: [5, 6, 7, 8, 9, 10, 11], blink: [13, 14, 15, 16, 17, 18, 19, 20], main: [22, 23, 24, 25, 26, 27, 28], led: 24, call: 27, back: 7, on: 8, delay: 18 };

/** another program, the same button code (lab variant 2) */
export const CODE_COUNT = [
  'void count_press(void *arg)',
  '{',
  '    int *count = arg;',
  '    *count = *count + 1;',
  '    ESP_LOGI(TAG, "presses: %d", *count);',
  '}',
  '',
  'void reset_count(void *arg)',
  '{',
  '    int *count = arg;',
  '    *count = 0;',
  '    ESP_LOGI(TAG, "long press: count reset");',
  '}',
  '',
  'void app_main(void)',
  '{',
  '    int presses = 0;',
  '    watch_button(BUTTON, count_press, reset_count, &presses);',
  '}',
];

/** ESP-IDF takes a callback (lab variant 3) */
export const CODE_BYE = [
  'void say_goodbye(void)',
  '{',
  '    ESP_LOGI(TAG, "goodbye");',
  '}',
  '',
  'void app_main(void)',
  '{',
  '    ESP_ERROR_CHECK(esp_register_shutdown_handler(say_goodbye));',
  '    ESP_LOGI(TAG, "restarting in 3 s");',
  '    vTaskDelay(pdMS_TO_TICKS(3000));',
  '    esp_restart();',
  '}',
];
export const BYE = { fn: 0, log: 2, reg: 7, msg: 8, wait: 9, restart: 10 };

/** mistake 2 (lab variant 5): toggle takes a led_t pointer */
export const CODE_WRONG_SIG = [
  'void toggle(led_t *led)',
  '{',
  '    led->on = 1 - led->on;',
  '    gpio_set_level(led->pin, led->on);',
  '    ESP_LOGI(TAG, "short press: LED %d", led->on);',
  '}',
  '',
  '// in app_main',
  'watch_button(BUTTON, toggle, blink, &led);',
];
export const CODE_FIXED_SIG = [
  'void toggle(void *arg)',
  '{',
  '    led_t *led = arg;',
  '    led->on = 1 - led->on;',
  '    gpio_set_level(led->pin, led->on);',
  '    ESP_LOGI(TAG, "short press: LED %d", led->on);',
  '}',
  '',
  '// in app_main',
  'watch_button(BUTTON, toggle, blink, &led);',
];
/** mistake 3 (lab variant 6): blink waits five seconds */
export const CODE_SLOW_BLINK = [
  'void blink(void *arg)',
  '{',
  '    led_t *led = arg;',
  '    ESP_LOGI(TAG, "long press: blink");',
  '    gpio_set_level(led->pin, 1 - led->on);',
  '    vTaskDelay(pdMS_TO_TICKS(5000));',
  '    gpio_set_level(led->pin, led->on);',
  '}',
];

// real log lines (lab/logs): the first four presses of each run
export const LOG_TRY = ['I (2728) button: short press: LED 1', 'I (3678) button: short press: LED 0', 'I (5518) button: long press: blink', 'I (6728) button: short press: LED 1'];
export const LOG_CB = ['I (2748) button: short press: LED 1', 'I (3698) button: short press: LED 0', 'I (5538) button: long press: blink', 'I (6748) button: short press: LED 1'];
export const LOG_COUNT = ['I (2713) button: presses: 1', 'I (3663) button: presses: 2', 'I (5503) button: long press: count reset', 'I (6713) button: presses: 1'];
/** v6: the press during the 5 s blink is lost; the next one (10 s) prints */
export const LOG_SLOW = ['I (2734) button: short press: LED 1', 'I (3684) button: short press: LED 0', 'I (5524) button: long press: blink', 'I (11734) button: short press: LED 1'];
/** v3: the shutdown handler runs, then the chip restarts */
export const LOG_BYE = ['I (1544) button: restarting in 3 s', 'I (4544) button: goodbye', 'ets Jul 29 2019 12:21:46', 'rst:0xc (SW_CPU_RESET),boot:0x12 (SPI_FAST_FLASH_BOOT)'];
/** v4, v5: the build errors (path and line numbers left out on screen) */
export const ERR_BRACKETS = [
  "main.c: In function 'app_main':",
  'error: invalid use of void expression',
  '    ESP_ERROR_CHECK(esp_register_shutdown_handler(say_goodbye()));',
  '                                                  ^~~~~~~~~~~~~',
];
export const ERR_SIG = [
  "error: passing argument 2 of 'watch_button' from incompatible pointer type",
  '    watch_button(BUTTON, toggle, blink, &led);',
  '                         ^~~~~~',
  '                         void (*)(led_t *)',
  "note: expected 'press_cb_t' {aka 'void (*)(void *)'}",
  "      but argument is of type 'void (*)(led_t *)'",
];

/**
 * A run paced to the voice: presses from `s` (scene seconds). Short presses log on release; the
 * long press logs when held reaches 1000 (the ring is full) and blinks the LED for `blinkFor`.
 * `lost` presses happen while a callback blocks: no log, no LED change.
 */
export type Press = { down: number; up: number; long?: boolean; lost?: boolean };
export function runPresses(s: number, blinkFor = 0.2, extra: Press[] = []): Press[] {
  return [
    { down: s, up: s + 0.3 },
    { down: s + 0.9, up: s + 1.2 },
    { down: s + 1.9, up: s + 3.3, long: true },
    { down: s + 3.9, up: s + 4.2 },
    ...extra,
  ].map((p) => ({ ...p, blinkFor }) as Press);
}
/** when each press's log line appears (null = a lost press) */
export const pressLogAt = (p: Press) => (p.lost ? null : p.long ? p.down + 1.0 : p.up);
/** the LED (0/1) at time t for a run, starting off; the long press blinks it for `blinkFor` */
export function ledAt(presses: Press[], t: number, blinkFor = 0.2): number {
  let on = 0;
  for (const p of presses) {
    if (p.lost) continue;
    const logAt = pressLogAt(p)!;
    if (t < logAt) break;
    if (p.long) {
      if (t < logAt + blinkFor) return 1 - on;
    } else on = 1 - on;
  }
  return on;
}
export const isDown = (presses: Press[], t: number) => presses.some((p) => t >= p.down && t < p.up);
/** 0..1 how full the hold ring is (a press counts to 1000 = 1 s) */
export function holdAt(presses: Press[], t: number): number {
  const p = presses.find((q) => t >= q.down && t < q.up);
  return p ? Math.min(1, (t - p.down) / 1.0) : 0;
}

// ── 1. the problem ─────────────────────────────────────────────────────────

export const PROBLEM = {
  want: at('p1'),
  short: w('p1', 'short'),
  long: w('p1', 'long'),
  blink: w('p1', 'blink'),
  fn: w('p2', 'function'),
  once: w('p2', 'once'),
  /** the first try: the LED lines go into watch_button */
  tryIn: w('p3', 'first'),
  ledLines: w('p3', 'lines'),
  onLong: w('p3', 'long'),
  onShort: w('p3', 'short'),
  /** held: 10 per pass, 1000 = one second */
  held: at('p4'),
  adds: w('p4', 'adds'),
  down: w('p4', 'down'),
  thousand: w('p4', 'thousand'),
  second: w('p4', 'second'),
  /** the run (v1): four presses paced to the voice */
  run: w('p5', 'run'),
  works: w('p6', 'works'),
  shortW: w('p6', 'short'),
  longW: w('p6', 'long'),
  /** the catch */
  full: w('p7', 'full'),
  copy: w('p7', 'copy'),
  different: w('p7', 'different'),
  someone: w('p8', 'someone'),
  cant: w('p8', "can't"),
  question: at('p9'),
  captions: [
    { at: at('p1'), text: 'short press → LED on / off · long press → a blink' },
    { at: at('p2'), text: 'the code that tells them apart: a function of its own, watch_button · written once' },
    { at: at('p3'), text: 'first try: your LED lines straight inside watch_button' },
    { at: at('p4'), text: 'held + 10 every 10 ms = how long the button is down, in ms · held reaches 1000 (1 s) → a long press' },
    { at: at('p5'), text: 'four presses (simulated in QEMU)' },
    { at: at('p6'), text: '✓ it works: short presses switch the LED, the long press blinks it' },
    { at: at('p7'), text: '✗ the button code is full of your LED code → another program needs its own copy' },
    { at: at('p8'), text: '✗ code someone else wrote: you can\'t put your lines in it' },
    { at: at('p9'), text: 'how can the button code run your code, without your code inside it?' },
  ] as Caption[],
};
export const PROBLEM_PRESSES = runPresses(PROBLEM.run + 1.2);

// ── 2. the answer ──────────────────────────────────────────────────────────

export const ANSWER = {
  views: { garage: at('a1'), hand: at('a3'), name: at('a5') },
  garage: {
    car: w('a1', 'car'),
    number: w('a1', 'number'),
    back: w('a1', 'back'),
    know: w('a2', 'know'),
    ready: w('a2', 'ready'),
    calls: w('a2', 'calls'),
  },
  hand: {
    fn: w('a3', 'function'),
    over: w('a3', 'hand'),
    happens: w('a4', 'happens'),
    runs: w('a4', 'runs'),
    carries: w('a4', 'carries'),
  },
  name: {
    callback: w('a5', 'callback'),
    back: w('a5', 'back'),
    def: w('a5', 'function'),
    happens: w('a5', 'happens'),
  },
  captions: [
    { at: at('a1'), text: 'a garage: you leave your number → "call me back when the car is ready"' },
    { at: at('a2'), text: 'the garage doesn\'t need to know what you\'ll do · it just calls the number' },
    { at: at('a3'), text: 'your LED lines in a function of your own → handed over to the button code' },
    { at: at('a4'), text: 'a long press → the button code runs your function → then carries on' },
    { at: at('a5'), text: 'callback = a function of yours, handed over, so other code can run it when something happens' },
  ] as Caption[],
};

// ── 3. the program ─────────────────────────────────────────────────────────

export const PROGRAM = {
  /** the right panel: the first try's LED lines leave, the calls take their place */
  right: at('c1'),
  lost: w('c1', 'lost'),
  calls: w('c1', 'calls'),
  onLong: w('c1', 'long'),
  onShort: w('c1', 'press', 1),
  newArgs: w('c2', 'arguments'),
  arg: w('c2', 'arg'),
  handed: w('c2', 'handed'),
  /** the left panel: your code */
  left: at('c3'),
  toggle: w('c3', 'toggle'),
  blink: w('c3', 'blink'),
  main: w('c4', 'bottom'),
  hands: w('c4', 'hands'),
  led: w('c4', 'address'),
  holds: w('c4', 'holds'),
  captions: [
    { at: at('c1'), text: 'the button code: your LED lines are gone · it calls on_long_press and on_press instead' },
    { at: at('c2'), text: 'on_press, on_long_press: the functions it was handed · arg: more in a moment' },
    { at: at('c3'), text: 'your code: toggle for a short press · blink for a long one' },
    { at: at('c4'), text: 'app_main hands toggle and blink to watch_button, with &led (gpio_num_t = ESP-IDF\'s type for a pin)' },
  ] as Caption[],
};

// ── 4. the call ────────────────────────────────────────────────────────────

export const CALL = {
  code: 'watch_button(BUTTON, toggle, blink, &led);',
  run: w('k1', 'call'),
  args: [
    { token: 'BUTTON', at: w('k1', 'pin'), title: 'pin', value: 'GPIO_NUM_18', sub: 'which button' },
    { token: 'toggle', at: w('k1', 'toggle'), title: 'on_press', value: 'toggle', sub: 'runs on a short press' },
    { token: 'blink', at: w('k1', 'blink'), title: 'on_long_press', value: 'blink', sub: 'runs on a long press' },
    { token: '&led', at: w('k1', 'address'), title: 'arg', value: '&led', sub: 'your data' },
  ],
  views: { address: at('k2'), brackets: at('k4'), calls: at('k5'), run: at('k6') },
  address: {
    brackets: w('k2', 'brackets'),
    name: w('k2', 'name'),
    addr: w('k2', 'address'),
    memory: w('k3', 'memory'),
    flash: w('k3', 'flash'),
    start: w('k3', 'start'),
  },
  brackets: {
    runs: w('k4', 'runs'),
    without: w('k4', 'Without'),
    phone: w('k4', 'phone'),
  },
  calls: {
    keeps: w('k5', 'keeps'),
    letGo: w('k5', 'go'),
    onPress: w('k5', 'calls'),
    runs: w('k5', 'runs'),
    returns: w('k5', 'returns'),
    carries: w('k5', 'carries'),
  },
  ran: {
    same: w('k6', 'same'),
    log: w('k6', 'log'),
    single: w('k6', 'single'),
  },
  captions: [
    { at: at('k1'), text: 'watch_button(pin, on_press, on_long_press, arg)' },
    { at: at('k2'), text: 'toggle, with no brackets = toggle\'s address' },
    { at: at('k3'), text: 'a function\'s instructions are stored in flash · its name stands for where they start' },
    { at: at('k4'), text: 'toggle(&led) → runs now · toggle → its address, a number not dialled yet' },
    { at: at('k5'), text: 'a short press → on_press(arg) → toggle runs → returns → the loop carries on' },
    { at: at('k6'), text: '✓ the same log · ✓ no line about your LED in the button code' },
  ] as Caption[],
};

export const CALL_PRESSES = runPresses(at('k6') + 0.2);

// ── 5. the type ────────────────────────────────────────────────────────────

export const TYPE = {
  code: 'typedef void (*press_cb_t)(void *arg);',
  run: w('t1', 'line'),
  /** cards in the order of their tokens on the line: returns · name · takes */
  args: [
    { token: 'void', at: w('t2', 'returns'), title: 'returns', value: 'void', sub: 'nothing' },
    { token: '(*press_cb_t)', at: w('t2', 'pointer'), title: 'name', value: 'press_cb_t', sub: 'a pointer to a function' },
    { token: '(void *arg)', at: w('t2', 'takes'), title: 'takes', value: 'void *arg', sub: 'one void pointer' },
  ],
  views: { context: at('t1'), read: at('t2'), name: at('t3'), match: at('t4') },
  context: { line: w('t1', 'line') },
  read: {
    name: w('t2', 'name'),
    pointer: w('t2', 'pointer'),
    fn: w('t2', 'function', 1),
    takes: w('t2', 'takes'),
    returns: w('t2', 'returns'),
  },
  name: {
    typedef: w('t3', 'gives'),
    config: w('t3', 'config'),
    cb: w('t3', 'callback'),
    t: w('t3', 'type'),
  },
  match: {
    match: w('t4', 'match'),
    nothing: w('t4', 'nothing'),
    one: w('t4', 'void'),
    both: w('t4', 'both'),
  },
  captions: [
    { at: at('t1'), text: 'the button code says what kind of function it can call' },
    { at: at('t2'), text: 'press_cb_t = a pointer to a function that takes one void pointer (arg) and returns nothing' },
    { at: at('t3'), text: 'typedef = gives a type a name · cb = callback · _t = a type' },
    { at: at('t4'), text: 'every function you hand over must match: returns nothing, takes one void pointer' },
  ] as Caption[],
};

// ── 6. arg ─────────────────────────────────────────────────────────────────

export const ARG = {
  views: { need: at('g1'), voidp: at('g2'), back: at('g3'), turn: at('g4'), count: at('g5'), same: at('g7') },
  need: {
    pin: w('g1', 'pin'),
    on: w('g1', 'whether'),
    led: w('g1', 'struct'),
  },
  voidp: {
    once: w('g2', 'once'),
    know: w('g2', 'know'),
    voidp: w('g2', 'void'),
    noType: w('g2', 'type'),
  },
  back: {
    looks: w('g3', 'looks'),
    keeps: w('g3', 'keeps'),
    back: w('g3', 'back'),
    every: w('g3', 'every'),
  },
  turn: {
    line: w('g4', 'first'),
    struct: w('g4', 'struct'),
    arrow: w('g4', 'arrow'),
    state: w('g4', 'state'),
  },
  count: {
    anything: w('g5', 'anything'),
    counter: w('g5', 'counter'),
    counts: w('g5', 'counts'),
    resets: w('g5', 'resets'),
    presses: w('g6', 'presses'),
    run: w('g6', 'Run'),
    zero: w('g6', 'zero'),
  },
  same: {
    change: w('g7', 'didn'),
    espidf: w('g7', 'ESP'),
    carries: w('g7', 'carries'),
  },
  captions: [
    { at: at('g1'), text: 'toggle needs the LED\'s pin and whether it\'s on · they live in led, in app_main' },
    { at: at('g2'), text: 'void pointer = an address with no type attached: it can point at anything' },
    { at: at('g3'), text: 'watch_button never looks inside · it hands the same address back on every call' },
    { at: at('g4'), text: 'led_t *led = arg; → a pointer to your struct again · led->on = the LED\'s state' },
    { at: at('g5'), text: 'another program, the same watch_button: count_press, reset_count, &presses' },
    { at: at('g6'), text: 'arg = &presses, an int · short press counts · long press resets to 0' },
    { at: at('g7'), text: 'watch_button didn\'t change · ESP-IDF calls that take a callback often take a void pointer too' },
  ] as Caption[],
};
export const ARG_PRESSES = runPresses(ARG.count.run + 1.0);

// ── 7. ESP-IDF takes callbacks too ─────────────────────────────────────────

export const ESPIDF = {
  code: 'ESP_ERROR_CHECK(esp_register_shutdown_handler(say_goodbye));',
  run: w('e1', 'shutdown'),
  args: [{ token: 'say_goodbye', at: w('e1', 'function'), title: 'handler', value: 'say_goodbye', sub: 'runs just before the chip restarts' }],
  views: { what: w('e1', 'function', 0, 0.5), type: at('e2'), program: at('e3'), run: at('e4'), limits: at('e5') },
  what: {
    runs: w('e1', 'runs'),
    restarts: w('e1', 'restarts'),
  },
  type: {
    header: w('e2', 'in'),
    reads: w('e2', 'reads'),
    nothing: w('e2', 'nothing'),
    returns: w('e2', 'returns'),
  },
  program: {
    noArgs: w('e3', 'arguments'),
    logs: w('e3', 'logs'),
    hands: w('e3', 'hands'),
    waits: w('e3', 'waits'),
    restart: w('e3', 'restart'),
  },
  ran: {
    run: w('e4', 'Run'),
    first: w('e4', 'first'),
    goodbye: w('e4', 'goodbye'),
    again: w('e4', 'again'),
  },
  limits: {
    check: w('e5', 'returns'),
    five: w('e5', 'five'),
    twice: w('e5', 'twice'),
    only: w('e6', 'only'),
    crash: w('e6', 'crash'),
  },
  captions: [
    { at: at('e1'), text: 'esp_register_shutdown_handler(fn): ESP-IDF runs fn just before the chip restarts' },
    { at: at('e2'), text: 'esp_system.h: typedef void (*shutdown_handler_t)(void); → takes nothing, returns nothing' },
    { at: at('e3'), text: 'say_goodbye logs one last line · app_main hands it over, waits 3 s, calls esp_restart()' },
    { at: at('e4'), text: 'esp_restart() runs say_goodbye first → "goodbye" → SW_CPU_RESET: restarted by software' },
    { at: at('e5'), text: 'returns an esp_err_t: room for 5 · the same function twice → ESP_ERR_INVALID_STATE' },
    { at: at('e6'), text: 'only on esp_restart() · after a crash, the chip restarts without them' },
  ] as Caption[],
};

// ── 8. mistakes ────────────────────────────────────────────────────────────

export const MISTAKES = {
  views: { brackets: at('m1'), sig: at('m2'), slow: at('m3') },
  brackets: {
    adding: w('m1', 'brackets'),
    calls: w('m1', 'calls'),
    nothing: w('m1', 'nothing'),
    stops: w('m1b', 'stops'),
    error: w('m1b', 'use', 0, -0.5),
    off: w('m1b', 'off'),
    itself: w('m1b', 'itself'),
  },
  sig: {
    match: w('m2', 'match'),
    takes: w('m2', 'takes'),
    stops: w('m2b', 'stops'),
    error: w('m2b', 'incompatible'),
    fix: w('m2b', 'fix'),
  },
  slow: {
    builds: w('m3', 'builds'),
    five: w('m3', 'five'),
    press: w('m3', 'press'),
    nothing: w('m3b', 'Nothing'),
    stuck: w('m3b', 'stuck'),
    lost: w('m3b', 'lost'),
    short: w('m3c', 'short'),
    quick: w('m3c', 'quick'),
    carry: w('m3c', 'carry'),
  },
  captions: [
    { at: at('m1'), text: 'mistake 1: brackets · say_goodbye() runs now and hands over what it returns: nothing' },
    { at: at('m1b'), text: 'the build stops · the fix: no brackets → the function itself' },
    { at: at('m2'), text: 'mistake 2: a function that doesn\'t match the type · toggle(led_t *led)' },
    { at: at('m2b'), text: 'the build stops · the fix: take a void pointer, turn it back inside' },
    { at: at('m3'), text: 'mistake 3: blink waits 5 s instead of 0.2 s · it builds fine' },
    { at: at('m3b'), text: '✗ the button code is stuck inside blink → the press is lost (QEMU, presses simulated)' },
    { at: at('m3c'), text: 'keep a callback short: do the quick part and return' },
  ] as Caption[],
};
/** the slow-blink run (v6): the long press fires, blink holds for 5 s, a press inside it is lost, the next one works */
export const SLOW = (() => {
  const s = MISTAKES.slow.press + 1.0;
  const fire = s + 1.9 + 1.0;
  return {
    start: s,
    fire,
    blinkFor: 5.0,
    presses: runPresses(s, 5.0).slice(0, 3).concat([
      { down: fire + 1.8, up: fire + 2.1, lost: true },
      { down: fire + 5.8, up: fire + 6.1 },
    ]),
  };
})();

// ── 9. payoff ──────────────────────────────────────────────────────────────

const PAY_LINE = w('x1', 'That');
export const PAYOFF = {
  name: w('x1', 'name'),
  hand: w('x1', 'hand'),
  calls: w('x1', 'calls'),
  arg: w('x1', 'arg'),
  line: PAY_LINE,
  recap: [
    { at: PAY_LINE + 1.0, k: 'watch_button(BUTTON, toggle, blink, &led);', v: 'hand over your functions: no brackets' },
    { at: PAY_LINE + 1.35, k: 'typedef void (*press_cb_t)(void *arg);', v: 'the kind of function it calls' },
    { at: PAY_LINE + 1.7, k: 'led_t *led = arg;', v: 'your data, handed back' },
    { at: PAY_LINE + 2.05, k: 'esp_register_shutdown_handler(say_goodbye);', v: 'ESP-IDF calls you back too' },
  ],
  next: w('x2', 'Next'),
};

// ── voiceover ─────────────────────────────────────────────────────────────

/** `text` is the script as written; `say` is what the cloned voice reads, if different
 *  ("G P I O", "app main", "watch button", "E S P error check", numbers as words); `pause` the
 *  silence before it */
export type VoLine = { id: string; scene: SceneId; at: number; text: string; say?: string; pause?: number };
export const VOICE = 'chatterbox:mair';
const L = (id: string, scene: SceneId, text: string, o: { say?: string; pause?: number } = {}): VoLine => ({ id, scene, at: at(id), text, ...o });

export const VO: VoLine[] = [
  // 1 · problem
  L('p1', 'problem', "Let's say you want the button from Basic GPIO to do two things: a short press switches the LED on or off, and a long press makes it blink.", { say: "Let's say you want the button from Basic G P I O to do two things. A short press switches the LED on or off, and a long press makes it blink.", pause: 0.8 }),
  L('p2', 'problem', 'And you want the code that tells a short press from a long one in a function of its own, called watch_button, so that you only write it once.', { say: 'And you want the code that tells a short press from a long one in a function of its own, called watch button, so that you only write it once.', pause: 0.6 }),
  L('p3', 'problem', 'The obvious first try is to put your LED lines straight into watch_button. On a long press, it blinks the LED, and on a short press, it switches it.', { say: 'The obvious first try is to put your LED lines straight into watch button. On a long press, it blinks the LED, and on a short press, it switches it.', pause: 0.8 }),
  L('p4', 'problem', 'Its loop adds ten to a variable called held every ten milliseconds, so held is how long the button has been down. When held reaches a thousand, which is one second, that\'s a long press.', { pause: 0.8 }),
  L('p5', 'problem', "Let's run it, and press the button a few times.", { pause: 0.8 }),
  L('p6', 'problem', 'It works: the short presses switch the LED, and the long press blinks it.', { pause: 5.0 }),
  L('p7', 'problem', 'But now the button code is full of your LED code. A program that wants a long press to do something else needs its own copy of watch_button, with different lines inside.', { say: 'But now, the button code is full of your LED code. A program that wants a long press to do something else needs its own copy of watch button, with different lines inside.', pause: 0.9 }),
  L('p8', 'problem', "And if someone else wrote the button code, you can't put your lines in it at all.", { pause: 0.5 }),
  L('p9', 'problem', 'So how can the button code run your code, without your code inside it?', { pause: 0.8 }),
  // 2 · answer
  L('a1', 'answer', 'Think of a garage fixing your car. You leave your phone number, and ask them to call you back when the car is ready.', { pause: 0.8 }),
  L('a2', 'answer', "The garage doesn't need to know what you'll do next. When the car is ready, it just calls the number.", { pause: 0.6 }),
  L('a3', 'answer', 'Code can work the same way. You keep your LED lines in a function of your own, and hand that function over to the button code.', { pause: 0.9 }),
  L('a4', 'answer', 'When a long press happens, the button code runs your function, and then it carries on watching the button.', { pause: 0.6 }),
  L('a5', 'answer', "That's called a callback, because the other code calls you back. A callback is a function of yours that you hand over, so other code can run it when something happens.", { say: "That's called a callback, because the other code calls you back. A callback is a function of yours, that you hand over, so other code can run it when something happens.", pause: 0.9 }),
  // 3 · program
  L('c1', 'program', "Here's the program with callbacks. On the right, the button code has lost your LED lines. Where they were, it now calls on_long_press, and on_press.", { say: "Here's the program with callbacks. On the right, the button code has lost your LED lines. Where they were, it now calls on long press, and on press.", pause: 0.6 }),
  L('c2', 'program', "Those two are new arguments of watch_button: they're the functions it has been handed. There's a third new one, called arg.", { say: "Those two are new arguments of watch button. They're the functions it has been handed. There's a third new one, called arg.", pause: 0.6 }),
  L('c3', 'program', 'On the left is your code. The LED lines live in two functions of your own: toggle, for a short press, and blink, for a long one.', { pause: 0.9 }),
  L('c4', 'program', "The app_main function, at the bottom, hands toggle and blink to watch_button, together with the address of led, which holds the LED's pin and whether it's on.", { say: "The app main function, at the bottom, hands toggle and blink to watch button, together with the address of LED, which holds the LED's pin, and whether it's on.", pause: 0.6 }),
  // 4 · call
  L('k1', 'call', "Let's look at that call. It hands watch_button four things: the button's pin, toggle for a short press, blink for a long press, and the address of led.", { say: "Let's look at that call. It hands watch button four things: the button's pin, toggle for a short press, blink for a long press, and the address of LED.", pause: 0.6 }),
  L('k2', 'call', "Notice that toggle and blink have no brackets after them. In C, a function's name on its own is its address.", { pause: 0.8 }),
  L('k3', 'call', 'Like a variable, a function lives in memory. Its instructions are stored in flash, with the rest of your program, and the name toggle stands for where they start.', { pause: 0.6 }),
  L('k4', 'call', "With brackets, toggle runs right now. Without them, you're handing over its address, like a phone number that hasn't been dialled yet.", { pause: 0.8 }),
  L('k5', 'call', 'watch_button keeps the two addresses. When you let go after a short press, it calls on_press, which runs toggle. When toggle returns, watch_button carries on with its loop.', { say: 'Watch button keeps the two addresses. When you let go after a short press, it calls on press, which runs toggle. When toggle returns, watch button carries on with its loop.', pause: 0.8 }),
  L('k6', 'call', "Same presses as before, and the log is the same, line for line. But this time, the button code doesn't contain a single line about your LED.", { pause: 0.8 }),
  // 5 · type
  L('t1', 'type', 'watch_button also has to say what kind of function it can call. That\'s what the typedef line at the top of the button code does.', { say: 'Watch button also has to say what kind of function it can call. That\'s what the type def line, at the top of the button code, does.', pause: 0.6 }),
  L('t2', 'type', 'Read it from the name outwards: press_cb_t is a pointer to a function. The function takes one argument, a void pointer called arg, and it returns nothing.', { say: 'Read it from the name outwards. Press C B T is a pointer to a function. The function takes one argument, a void pointer called arg, and it returns nothing.', pause: 0.8 }),
  L('t3', 'type', 'typedef gives that type a name, the way gpio_config_t names a struct. The cb in the name is short for callback, and the t means it\'s a type.', { say: 'Type def gives that type a name, the way G P I O config T names a struct. The C B in the name is short for callback, and the T means it\'s a type.', pause: 0.8 }),
  L('t4', 'type', 'Every function you hand over has to match it: it returns nothing, and takes one void pointer. toggle and blink both do.', { say: 'Every function you hand over has to match it. It returns nothing, and takes one void pointer. Toggle and blink both do.', pause: 0.8 }),
  // 6 · arg
  L('g1', 'arg', "So what is arg for? toggle needs to know which pin the LED is on, and whether it's on right now. Those live in led, a struct inside app_main.", { say: "So what is arg for? Toggle needs to know which pin the LED is on, and whether it's on right now. Those live in LED: a struct, inside app main.", pause: 0.9 }),
  L('g2', 'arg', "But watch_button was written once, for any program, so it can't know what a led_t is. Instead, it takes your data as a void pointer, which is an address with no type attached.", { say: "But watch button was written once, for any program, so it can't know what an LED T is. Instead, it takes your data as a void pointer, which is an address with no type attached.", pause: 0.7 }),
  L('g3', 'arg', 'And watch_button never looks inside. It keeps the address, and hands it back to your function every time it calls it.', { say: 'And watch button never looks inside. It keeps the address, and hands it back to your function, every time it calls it.', pause: 0.6 }),
  L('g4', 'arg', "Inside toggle, the first line turns arg back into a pointer to your struct: led_t star led equals arg. From then on, led arrow on is the LED's state, as in the pointers video.", { say: "Inside toggle, the first line turns arg back into a pointer to your struct. LED T, star, LED, equals arg. From then on, LED arrow on is the LED's state, as in the pointers video.", pause: 0.8 }),
  L('g5', 'arg', 'A void pointer can point at anything, so another program can use the same watch_button with a counter. A short press counts, and a long press resets the count to zero.', { say: 'A void pointer can point at anything. So another program can use the same watch button with a counter. A short press counts, and a long press resets the count to zero.', pause: 0.9 }),
  L('g6', 'arg', 'Here, arg is the address of presses, an int. Run it, and the log counts the presses, and after the long press it starts again from zero.', { pause: 0.6 }),
  L('g7', 'arg', "watch_button itself didn't change at all. That's why ESP-IDF calls that take a callback often take a void pointer as well: it carries your data to your function.", { say: "Watch button itself didn't change, at all. That's why ESP-IDF calls that take a callback often take a void pointer as well. It carries your data to your function.", pause: 1.0 }),
  // 7 · ESP-IDF
  L('e1', 'espidf', 'ESP-IDF takes callbacks too. One of the simplest is esp_register_shutdown_handler. You hand it a function, and ESP-IDF runs it just before the chip restarts.', { say: 'ESP-IDF takes callbacks too. One of the simplest is E S P register shutdown handler. You hand it a function, and ESP-IDF runs it just before the chip restarts.', pause: 0.6 }),
  L('e2', 'espidf', 'Its type is in esp_system.h, and it reads like yours: shutdown_handler_t is a pointer to a function that takes nothing, and returns nothing.', { say: 'Its type is in E S P system dot H, and it reads like yours. Shutdown handler T is a pointer to a function that takes nothing, and returns nothing.', pause: 0.8 }),
  L('e3', 'espidf', 'So say_goodbye takes no arguments. Here, it just logs one last line. app_main hands it over, waits three seconds, and then calls esp_restart, which restarts the chip.', { say: 'So say goodbye takes no arguments. Here, it just logs one last line. App main hands it over, waits three seconds, and then calls E S P restart, which restarts the chip.', pause: 0.8 }),
  L('e4', 'espidf', 'Run it, and esp_restart runs say_goodbye first. You see goodbye, and then the chip starts up again.', { say: 'Run it, and E S P restart runs say goodbye first. You see goodbye, and then the chip starts up again.', pause: 0.8 }),
  L('e5', 'espidf', "It returns an esp_err_t, so you wrap it in ESP_ERROR_CHECK. ESP-IDF has room for five of these functions, and it won't take the same one twice.", { say: "It returns an E S P error T, so you wrap it in E S P error check. ESP-IDF has room for five of these functions, and it won't take the same one twice.", pause: 0.8 }),
  L('e6', 'espidf', 'And ESP-IDF only runs them when your code calls esp_restart. After a crash, the chip restarts without them.', { say: 'And ESP-IDF only runs them when your code calls E S P restart. After a crash, the chip restarts without them.', pause: 0.6 }),
  // 8 · mistakes
  L('m1', 'mistakes', 'Here are three mistakes people make with callbacks. The first is adding brackets. say_goodbye with brackets calls the function right there, and hands over what it returns, which is nothing.', { say: 'Here are three mistakes people make with callbacks. The first is adding brackets. Say goodbye with brackets calls the function right there, and hands over what it returns, which is nothing.', pause: 0.8 }),
  L('m1b', 'mistakes', 'So the build stops: invalid use of void expression. Take the brackets off, and you hand over the function itself.', { pause: 0.6 }),
  L('m2', 'mistakes', "The second is a function that doesn't match the type. Say toggle takes a pointer to a led_t, instead of a void pointer.", { say: "The second is a function that doesn't match the type. Let's say toggle takes a pointer to an LED T, instead of a void pointer.", pause: 1.0 }),
  L('m2b', 'mistakes', 'The build stops at the call to watch_button: incompatible pointer type. The fix is to take a void pointer, and turn it back inside, as before.', { say: 'The build stops at the call to watch button: incompatible pointer type. The fix is to take a void pointer, and turn it back inside, as before.', pause: 0.6 }),
  L('m3', 'mistakes', "The third one builds without a complaint. Make blink's delay five seconds, instead of a fifth of a second, and press the button during the delay.", { pause: 1.0 }),
  L('m3b', 'mistakes', "Nothing happens. The button code is stuck inside blink, so it can't look at the button, and that press is lost.", { pause: 5.0 }),
  L('m3c', 'mistakes', 'So keep a callback short. Do the quick part, and return, so the code that called you can carry on.', { pause: 1.2 }),
  // 9 · payoff
  L('x1', 'payoff', "So: a function's name is its address, you hand it over, and the other code calls it back when something happens, with your data in arg. That's a callback.", { say: "So, a function's name is its address. You hand it over, and the other code calls it back when something happens, with your data in arg. That's a callback.", pause: 0.6 }),
  L('x2', 'payoff', 'Next up: Components and the registry.', { say: 'Next up: Components, and the registry.', pause: 1.2 }),
];
