/**
 * FreeRTOS semaphores — the timeline. Single source of truth for picture AND sound.
 * PURE ESP-IDF, only what earlier videos taught plus the new calls: xSemaphoreCreateBinary,
 * xSemaphoreCreateCounting, uxSemaphoreGetCount (xSemaphoreTake / xSemaphoreGive and the
 * mutex are from the mutexes video; the flag from the queues video; esp_timer busy work and
 * uxTaskPriorityGet from the scheduler video; the priority inversion program from that video).
 *
 *   want (work must wait until setup says go, and start straight away) → flag (try 1, checked
 *   every 100 ms, real: 56.6 ms late, 13 checks) → binary (try 2, real: 39 µs, no checks →
 *   BINARY SEMAPHORE; catch: remembers one give) → code → calls (starts empty, anyone gives,
 *   a give on a given one is lost) → counting (5 jobs: binary 2 of 5, counting 5 of 5) →
 *   keys (counting(2, 2): two at a time) → trap (a semaphore as a lock: 1004 ms, no
 *   inheritance; no first give: nobody gets in) → payoff
 *
 * Every log line is REAL output from an ESP32-S3 board (./lab, ESP-IDF v6.0.2, ./lab/logs).
 * Times are SCENE-RELATIVE. `node scripts/vo-plan.ts freertos-semaphores` writes VO_AT /
 * VO_WORDS / SCENE_DUR below; cues are `w(line, word)`. Import-free (type-only imports are
 * erased). Every claim is sourced in ./FACTS.md.
 */
import type { Caption } from '../../components/pwm';
import type { Run } from '../freertos-priority-inversion/timeline';

export const FPS = 30;
export const SECTION = '2-freertos';
export const VOICE = 'chatterbox:mair';

// ── generated: VO plan (node scripts/vo-plan.ts freertos-semaphores) — do not edit by hand ──
export const VO_AT: Record<string, number> = {"w1":0.5,"w2":4.1,"w3":8.92,"f1":1,"f2":9.46,"f3":14.36,"f4":17.98,"f5":27,"b1":1,"b2":8.7,"b3":17.5,"b4":23.2,"b5":36.48,"b6":38.92,"b7":47.64,"b8":57.28,"t1":1,"t2":4.68,"t3":13.54,"t4":18.58,"t5":28.44,"t6":38.68,"k1":1,"k2":7.06,"k3":16.36,"n1":1,"n2":10.06,"n3":25.28,"n4":28.56,"n4b":37.84,"n5":47.14,"n6":59.54,"p1":1,"p2":8.36,"p3":19.76,"p4":29.4,"p5":35.84,"p6":45.54,"x1":1,"x2":5.58,"x2b":19.82,"x3":31.94,"x4":44.44,"x5":55.36,"z1":0.6,"z2":19.46};
export const SCENE_DUR: Record<string, number> = {"want":18.74,"flag":37.48,"binary":63.86,"words":46.74,"code":30.32,"counting":66.56,"keys":56.52,"trap":63.78,"payoff":27.18};
export const VO_WORDS: Record<string, [string, number][]> = {
  w1: [["Let's",0],["say",0.3],["you",0.44],["want",0.56],["an",0.68],["LED",0.86],["to",1.1],["come",1.36],["on",1.5],["the",1.64],["moment",1.76],["your",1.98],["program",2.22],["is",2.52],["ready.",2.74]],
  w2: [["Here,",0],["the",0.52],["setup",0.58],["task",0.84],["gets",1.22],["things",1.58],["ready,",1.86],["and",2.62],["that",2.72],["takes",2.88],["it",3.1],["a",3.3],["little",3.4],["over",3.5],["a",3.84],["second.",3.98]],
  w3: [["the",0],["work",0.28],["tasks",0.5],["which",0.94],["is",1.24],["the",1.4],["LED",1.54],["on,",1.8],["so",2.46],["it",2.74],["must",2.82],["not",2.96],["start",3.16],["before",3.46],["the",3.78],["setup",3.96],["task",4.2],["is",4.54],["done.",4.78],["And",5.78],["once",5.8],["it",6],["is",6.14],["done,",6.28],["the",6.88],["LED",6.9],["should",7.16],["come",7.5],["on",7.72],["straight",7.86],["away.",8.1]],
  f1: [["The",0],["first",0.26],["thing",0.48],["you",0.7],["might",0.82],["try",0.96],["is",1.2],["a",1.34],["flag,",1.56],["as",2.16],["in",2.22],["the",2.36],["cues",2.48],["video.",2.7],["The",3.66],["setup",3.9],["task",4.16],["sits",4.6],["a",5.1],["flag",5.3],["called",5.66],["setup",6.2],["done",6.5],["when",6.78],["it",7.32],["is",7.42],["finished.",7.58]],
  f2: [["The",0],["word",0.16],["task",0.34],["checks",0.7],["the",1],["flag",1.16],["every",1.42],["100",1.8],["milliseconds",2.08],["and",2.48],["sleeps",3.26],["in",3.54],["between.",3.78]],
  f3: [["Let's",0],["flash",0.4],["it",0.66],["to",0.82],["the",0.94],["board",1.04],["and",1.32],["see",1.86],["what",2.08],["we",2.22],["get.",2.36]],
  f4: [["The",0],["LED",0.28],["did",0.5],["come",0.88],["on,",1.16],["but",1.54],["57",1.68],["milliseconds",2.26],["after",2.78],["the",3.28],["set",3.46],["of",3.62],["task",3.76],["was",3.98],["done,",4.18],["and",4.86],["the",5.04],["work",5.12],["task",5.32],["woke",5.58],["up",5.82],["13",6.02],["times",6.42],["just",6.9],["to",7.06],["find",7.24],["out",7.42],["that",7.64],["it",7.76],["was",7.86],["too",8],["early.",8.16]],
  f5: [["Checking",0],["more",0.34],["often",0.58],["makes",0.82],["it",1.04],["less",1.22],["late,",1.36],["but",1.84],["it",1.86],["wakes",1.98],["up",2.14],["even",2.4],["more.",2.7],["Checking",3.68],["less",3.96],["often",4.3],["saves",4.74],["wake",5.14],["-ups,",5.4],["but",6.06],["makes",6.26],["it",6.5],["later.",6.68],["There's",7.5],["no",7.7],["good",7.88],["setting.",8.08]],
  b1: [["Here's",0],["what",0.28],["you",0.4],["really",0.56],["want.",0.82],["The",1.72],["word",1.86],["task",2.06],["should",2.52],["sleep",3],["until",3.34],["the",3.6],["setup",3.76],["task",4.04],["says",4.48],["go",4.82],["and",5.2],["wake",5.8],["up",6.02],["the",6.24],["moment",6.4],["it",6.62],["does.",6.84]],
  b2: [["You",0],["know",0.18],["this",0.32],["from",0.48],["restaurants",0.72],["that",1.08],["hand",1.42],["you",1.68],["a",1.86],["buzzer",2.06],["when",2.3],["you",2.48],["order.",2.62],["You",3.56],["sit",3.66],["down",3.86],["and",4.12],["relax,",4.28],["and",5.04],["when",5.2],["your",5.32],["food",5.44],["is",5.64],["ready,",5.8],["the",6.52],["kitchen",6.6],["makes",6.88],["your",7.22],["buzzer",7.46],["go",7.84],["off.",7.96]],
  b3: [["You",0],["don't",0.18],["keep",0.44],["walking",0.56],["back",0.88],["to",1.12],["the",1.28],["counter",1.4],["to",1.66],["ask,",1.88],["the",2.72],["semaphore",2.82],["works",3.36],["exactly",3.68],["like",4.1],["that",4.5],["buzzer.",4.72]],
  b4: [["The",0],["setup",0.36],["task",0.68],["is",1.1],["the",1.48],["kitchen.",1.68],["When",2.68],["it",2.82],["is",2.94],["done",3.1],["it",3.36],["gives",3.68],["the",3.9],["semaphore.",4.12],["The",5.24],["work",5.36],["task",5.6],["is",5.96],["you.",6.28],["It",7.32],["takes",7.56],["the",7.76],["semaphore",7.94],["which",8.48],["means",8.66],["it",8.92],["waits",9.14],["asleep",9.56],["until",10.38],["the",11.12],["semaphore",11.36],["has",11.8],["been",12],["given.",12.2]],
  b5: [["Let's",0],["flash",0.42],["this",0.7],["version.",1.04]],
  b6: [["This",0],["time",0.34],["the",0.66],["LED",0.94],["came",1.2],["on",1.58],["39",1.78],["microseconds",2.36],["after",3.14],["the",3.52],["setup",3.76],["task",4.02],["was",4.42],["done,",4.6],["and",5.12],["the",5.48],["work",5.58],["task",5.8],["didn't",6.16],["wake",6.72],["up",6.86],["once",7.16],["before",7.4],["that.",7.8]],
  b7: [["This",0],["kind",0.3],["is",0.56],["called",0.74],["a",0.92],["binary",1.06],["semaphore,",1.38],["because",2.52],["it",2.76],["only",2.9],["has",3.14],["two",3.42],["states,",3.72],["given",4.72],["or",4.86],["not",5.42],["given,",5.64],["just",6.7],["like",6.84],["the",7.02],["buzzer,",7.18],["buzzing",8.06],["or",8.3],["not.",8.8]],
  b8: [["There's",0],["a",0.36],["catch",0.46],["though,",0.7],["it",1.34],["can",1.56],["only",1.7],["remember",1.92],["one",2.3],["gif,",2.64],["and",3.42],["we'll",3.48],["get",3.62],["to",3.74],["that",3.9],["in",4.06],["a",4.22],["moment.",4.34]],
  t1: [["Before",0],["the",0.38],["code,",0.56],["let's",0.98],["pin",1.16],["down",1.3],["what",1.52],["give",1.74],["and",1.98],["take",2.12],["actually",2.34],["mean.",2.78]],
  t2: [["Picture",0],["a",0.4],["semaphore",0.62],["as",1.08],["a",1.28],["box",1.46],["that",1.64],["can",1.96],["hold",2.12],["tokens,",2.48],["give,",3.78],["puts",4.68],["a",4.68],["token",4.84],["into",5.14],["the",5.4],["box,",5.56],["and",6.66],["take",6.78],["takes",7.08],["one",7.86],["out.",8.08]],
  t3: [["If",0],["the",0.18],["box",0.28],["is",0.46],["empty,",0.62],["take",1.38],["waits",1.46],["asleep",1.8],["until",2.34],["some",2.92],["task",3.22],["gives",3.56],["the",3.78],["token.",3.94]],
  t4: [["A",0],["binary",0.28],["semaphore's",0.62],["box",1.3],["holds",1.6],["one",1.96],["token",2.28],["at",2.66],["most,",2.82],["and",3.54],["it",3.68],["starts",3.78],["out",4.04],["empty.",4.32],["So",5.24],["the",5.36],["first",5.48],["take",5.72],["always",6.08],["waits",6.56],["for",6.9],["a",7.14],["give,",7.28],["and",7.84],["that",7.98],["is",8.1],["what",8.2],["makes",8.36],["it",8.56],["a",8.72],["signal.",8.86]],
  t5: [["A",0],["mutex",0.3],["is",0.74],["the",0.98],["same",1.14],["kind",1.34],["of",1.54],["box,",1.72],["but",2.42],["it",2.74],["starts",2.88],["with",3.14],["its",3.4],["token",3.6],["already",3.94],["inside.",4.38],["That",5.68],["token",5.9],["is",6.22],["the",6.4],["key,",6.54],["and",7.3],["only",7.42],["the",7.66],["task",7.88],["that",8.14],["took",8.36],["it",8.56],["may",8.8],["put",9.04],["it",9.22],["back.",9.38]],
  t6: [["With",0],["a",0.3],["semaphore,",0.42],["any",1.48],["task",1.66],["may",1.96],["give.",2.22],["Here",3.14],["the",3.32],["setup",3.54],["task",3.78],["gives,",4.12],["and",5.02],["the",5.06],["work",5.14],["task",5.38],["takes.",5.68]],
  k1: [["Here's",0],["the",0.32],["code.",0.42],["The",1.32],["setup",1.48],["task",1.72],["does",2.08],["its",2.42],["work,",2.6],["and",3.32],["then",3.36],["it",3.46],["calls",3.62],["X",4],["semaphore",4.48],["kif.",5.04]],
  k2: [["The",0],["work",0.24],["task",0.46],["calls",0.9],["X",1.46],["semaphore",1.78],["take",2.26],["with",2.56],["Portmax",3.14],["delay",3.56],["so",3.98],["it",4.66],["waits",4.8],["for",5],["as",5.28],["long",5.4],["as",5.58],["it",5.74],["takes",5.86],["and",6.2],["then",6.96],["it",7.28],["switches",7.56],["the",7.84],["LED",8.12],["on.",8.3]],
  k3: [["In",0],["Atmane,",0.22],["we",1.02],["set",1.28],["up",1.46],["the",1.6],["LED",1.7],["pin,",2.04],["and",2.7],["make",2.92],["the",3.08],["semaphore",3.26],["before",3.8],["the",4.12],["task",4.34],["start,",4.6],["with",5.46],["X",5.7],["semaphore",6.02],["create",6.58],["binary.",6.92],["It",7.86],["takes",8],["no",8.2],["arguments,",8.46],["and",9.42],["it",9.48],["returns",9.6],["a",9.92],["handle,",10.12],["or",10.7],["null",10.9],["if",11.12],["there's",11.4],["no",11.58],["memory",11.72],["left.",12]],
  n1: [["Now",0],["for",0.22],["the",0.4],["catch.",0.52],["Let's",1.52],["say",1.8],["there",2],["are",2.18],["five",2.32],["jobs,",2.58],["done",3.4],["20",3.66],["milliseconds",4.06],["apart,",4.44],["and",5.34],["the",5.38],["work",5.5],["task",5.68],["needs",6],["100",6.4],["milliseconds",6.86],["to",7.32],["handle",7.66],["each",7.88],["one.",8.14]],
  n2: [["With",0],["a",0.3],["binary",0.44],["semaphore,",0.82],["the",1.8],["first",2],["give",2.26],["wakes",2.48],["the",3.04],["work",3.26],["task",3.46],["and",3.74],["the",4.3],["second",4.42],["one",4.7],["waits",5],["in",5.26],["the",5.52],["box,",5.62],["but",6.24],["the",6.66],["third,",6.86],["fourth",7.42],["and",7.68],["fifth",8.12],["find",8.4],["the",8.84],["box",9.02],["already",9.24],["full.",9.66],["X",10.7],["semaphore",10.92],["give",11.42],["returns",11.66],["PD",12.18],["false,",12.56],["and",13.48],["those",13.7],["gives",13.98],["are",14.2],["lost.",14.42]],
  n3: [["The",0],["word",0.16],["task",0.34],["handled",0.72],["two",1],["jobs",1.32],["out",1.76],["of",2.02],["five.",2.18]],
  n4: [["The",0],["fix",0.26],["is",0.46],["the",0.78],["other",0.92],["kind",1.1],["of",1.3],["semaphore.",1.46],["The",2.48],["counting",2.54],["kind.",2.82],["Its",3.7],["box",3.88],["can",4.18],["hold",4.44],["many",4.66],["tokens.",5],["Every",6.06],["give",6.26],["adds",6.5],["one",6.8],["and",7.08],["every",7.34],["take",7.62],["removes",7.94],["one.",8.32]],
  n4b: [["Think",0],["of",0.24],["the",0.44],["order",0.6],["tickets",0.76],["in",1.08],["a",1.3],["busy",1.4],["kitchen.",1.56],["Every",2.62],["finished",2.82],["order",3.1],["puts",3.42],["a",3.62],["ticket",3.8],["on",3.94],["the",4.14],["rail,",4.24],["and",4.96],["the",5.06],["waiter",5.18],["takes",5.4],["one",5.72],["ticket",6.08],["per",6.36],["trip,",6.54],["so",7.3],["no",7.52],["order",7.88],["is",8.22],["forgotten.",8.4]],
  n5: [["You",0],["make",0.22],["it",0.4],["with",0.56],["X",0.7],["semaphore,",0.94],["create",1.88],["counting.",1.96],["The",3.02],["first",3.16],["number",3.4],["is",3.7],["how",3.96],["many",4.2],["tokens",4.36],["the",4.78],["box",4.96],["can",5.16],["hold,",5.36],["here",5.96],["10.",6.16],["The",6.96],["second",7.14],["is",7.38],["how",7.64],["many",7.84],["it",7.96],["starts",8.14],["with,",8.44],["here",9.1],["zero,",9.18],["because",10.18],["no",10.46],["jobs",10.8],["are",11.08],["done",11.34],["yet.",11.54]],
  n6: [["This",0],["time,",0.3],["every",0.7],["give",0.98],["works,",1.2],["and",1.9],["the",1.98],["work",2.08],["task",2.28],["handles",2.66],["all",3.04],["five",3.38],["jobs,",3.66],["one",4.28],["after",4.42],["another.",4.68]],
  p1: [["Let's",2.26],["say",2.86],["there",3.04],["are",3.44],["only",3.56],["two",3.8],["slots",4.1],["for",4.4],["something,",4.62],["and",5.32],["four",5.46],["tasks",5.76],["want",6.14],["one.",6.42]],
  p2: [["It's",0],["like",0.26],["a",0.4],["small",0.54],["car",0.84],["park",1.14],["with",1.38],["two",1.66],["spaces.",1.92],["A",3.2],["car",3.36],["may",3.56],["only",3.72],["drive",3.94],["in",4.2],["when",4.4],["a",4.58],["space",4.74],["is",4.9],["free,",5.12],["and",5.74],["otherwise",5.92],["it",6.24],["waits",6.48],["at",6.7],["the",7],["gate.",7.1],["When",8.14],["a",8.28],["car",8.4],["leaves,",8.58],["it",9.4],["spaces",9.64],["free",9.98],["again.",10.46]],
  p3: [["So",0],["this",0.24],["time,",0.42],["the",1.04],["box",1.24],["starts",1.44],["full,",1.72],["two",2.58],["tokens,",2.78],["one",3.7],["for",3.8],["each",4.02],["free",4.18],["space.",4.4],["Taking",5.52],["a",5.68],["token",5.9],["is",6.14],["driving",6.36],["in,",6.66],["and",7.34],["giving",7.6],["it",7.78],["back",7.96],["is",8.2],["driving",8.4],["out.",8.7]],
  p4: [["Each",0],["task",0.28],["takes",0.68],["a",0.98],["token,",1.16],["uses",2.02],["its",2.32],["slot",2.58],["for",2.84],["300ms,",3.06],["and",4.54],["gives",4.8],["the",5],["token",5.22],["back.",5.52]],
  p5: [["Task",0],["A",0.28],["and",0.54],["Task",0.68],["B",0.9],["get",1.18],["in",1.38],["straight",1.54],["away.",1.74],["Task",2.86],["C",2.9],["and",3.24],["Task",3.5],["D",3.78],["wait",4.08],["asleep",4.32],["at",4.94],["the",5.46],["gate",5.62],["until",5.86],["the",6.52],["first",6.68],["two",6.88],["give",7.16],["their",7.36],["tokens",7.54],["back",7.86],["and",8.2],["then",8.48],["they",8.6],["get",8.76],["in.",8.9]],
  p6: [["UX",0],["semaphore",0.46],["get",0.9],["count",1.1],["tells",1.42],["you",1.9],["how",2.08],["many",2.22],["tokens",2.4],["are",2.76],["in",2.94],["the",3.06],["box",3.16],["right",3.38],["now.",3.58],["After",4.46],["task",4.6],["A",4.86],["got",5.18],["in",5.36],["there",5.54],["was",5.68],["one",5.82],["left",6.08],["and",6.38],["after",6.98],["task",7.22],["B",7.56],["got",7.84],["in",8.06],["there",8.32],["were",8.6],["none.",8.78]],
  x1: [["Now",0],["for",0.24],["the",0.4],["mistake",0.52],["people",0.88],["make",1.2],["with",1.54],["semaphores,",1.72],["using",2.82],["one",3.16],["as",3.42],["a",3.6],["lock.",3.76]],
  x2: [["Here",0],["are",0.34],["the",0.52],["three",0.66],["tasks",0.98],["from",1.4],["the",1.7],["priority",1.86],["invasion",2.26],["video,",2.64],["run",3.48],["on",3.68],["this",3.86],["board",4],["twice,",4.24],["once",5.04],["with",5.38],["the",5.54],["mutex,",5.66],["and",6.4],["once",6.6],["with",6.88],["a",7.1],["binary",7.24],["semaphore",7.56],["as",8.16],["the",8.44],["lock.",8.62],["Because",9.46],["a",9.76],["binary",9.92],["semaphore",10.22],["starts",10.76],["empty,",11.1],["it",12],["has",12.16],["to",12.32],["be",12.48],["given",12.6],["once",12.84],["first.",13.24]],
  x2b: [["With",0],["the",0.28],["Mutex,",0.44],["the",1.36],["low",1.44],["task",1.62],["is",1.98],["raised",2.18],["to",2.46],["priority",2.74],["3,",2.98],["while",3.74],["the",4.04],["high",4.18],["task",4.42],["waits,",4.78],["so",5.52],["the",5.78],["medium",5.9],["task",6.2],["cannot",6.74],["get",7.14],["in",7.4],["between,",7.56],["and",8.32],["the",8.54],["high",8.66],["task",8.92],["gets",9.32],["the",9.64],["lock",9.86],["after",10.06],["23",10.52],["milliseconds.",11.04]],
  x3: [["With",0],["the",0.3],["binary",0.46],["semaphore,",0.82],["nobody",1.84],["raises",2.02],["the",2.52],["low",2.78],["task.",2.94],["The",3.84],["medium",4],["task",4.3],["runs",4.78],["its",5.1],["whole",5.34],["second,",5.58],["and",6.32],["the",6.52],["high",6.6],["task",6.82],["waits",7.18],["a",7.38],["thousand",7.58],["and",7.94],["four",8.14],["milliseconds.",8.32],["A",9.58],["semaphore",9.7],["doesn't",10.22],["lend",10.62],["its",10.86],["priority.",11.1]],
  x4: [["And",0],["if",0.2],["you",0.3],["forget",0.44],["that",0.68],["first",0.9],["give,",1.12],["the",1.96],["box",2.04],["stays",2.26],["empty",2.58],["and",2.96],["nobody",3.5],["ever",3.76],["gets",4.12],["in.",4.38],["Here,",5.44],["the",5.96],["low",6.06],["task",6.26],["waited",6.66],["3",6.92],["seconds",7.28],["for",7.56],["a",7.78],["token",7.9],["that",8.14],["never",8.36],["came",8.54],["and",8.88],["then",9.58],["gave",9.72],["up.",9.94]],
  x5: [["So,",0],["to",0.58],["guard",0.74],["something",0.92],["that",1.24],["tasks",1.5],["share,",1.8],["use",2.72],["a",2.8],["mutex,",2.94],["use",3.92],["a",4.02],["semaphorta",4.22],["signal,",4.82],["or",5.42],["to",5.6],["count",5.74]],
  z1: [["A",0],["semaphore",0.32],["is",0.84],["a",1.02],["box",1.14],["of",1.28],["tokens.",1.52],["Giving",2.64],["puts",2.74],["a",3.1],["token",3.28],["in,",3.54],["and",4.16],["taking",4.34],["gets",4.66],["one",4.92],["out,",5.14],["or",5.64],["waits",5.86],["while",6.1],["the",6.38],["box",6.52],["is",6.72],["empty.",6.9],["A",7.96],["binary",8.16],["semaphore",8.58],["holds",9.22],["one",9.5],["token,",9.82],["so",10.6],["it's",10.82],["a",11.1],["signal.",11.26],["Counting",12.3],["semaphores",12.56],["hold",13.12],["many,",13.42],["so",14.18],["they",14.5],["can",14.64],["count,",14.78],["or",15.44],["share",15.54],["a",15.78],["few",15.96],["slots.",16.12],["That's",17.08],["a",17.4],["semaphore.",17.52]],
  z2: [["Next",0],["up,",0.28],["task",0.98],["notifications.",1.12]],
};
// ── end generated ──

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9.]/g, '').replace(/\.$/, '');
export const at = (id: string) => VO_AT[id] ?? 0;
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

// ── scenes ─────────────────────────────────────────────────────────────────

export const TAIL: Record<string, number> = { want: 1.4, flag: 2.0, binary: 2.0, words: 2.0, code: 1.6, counting: 2.0, keys: 2.0, trap: 2.4, payoff: 6.0 };
const dur = (id: string, fallback: number) => SCENE_DUR[id] ?? fallback;
export const SCENES = [
  { id: 'want', dur: dur('want', 20) },
  { id: 'flag', dur: dur('flag', 45) },
  { id: 'binary', dur: dur('binary', 55) },
  { id: 'words', dur: dur('words', 60) },
  { id: 'code', dur: dur('code', 25) },
  { id: 'counting', dur: dur('counting', 50) },
  { id: 'keys', dur: dur('keys', 40) },
  { id: 'trap', dur: dur('trap', 40) },
  { id: 'payoff', dur: dur('payoff', 18) },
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
export const SEMAPHORES_FRAMES = Math.round(SECONDS * FPS);

// ── colours ────────────────────────────────────────────────────────────────
/** the giver (setup / jobs) amber-pink, the taker (work) blue; the semaphore cyan (structure) */
export const TASK_COLOR: Record<string, string> = { setup: '#ff6ec7', jobs: '#ff6ec7', work: '#4d8dff', A: '#ff6ec7', B: '#ffb02e', C: '#4d8dff', D: '#9d4edd' };

// ── the runs (ESP32-S3, ./lab/logs) ────────────────────────────────────────

export const LOG_FLAG = [
  'I (264) sem: work: waiting for setup',
  'I (264) sem: setup: getting things ready',
  'I (1504) sem: setup: done',
  'I (1564) sem: work: LED on 56613 us after setup was done (checked 13 times)',
];
export const LOG_BINARY = [
  'I (264) sem: work: waiting for setup',
  'I (264) sem: setup: getting things ready',
  'I (1504) sem: setup: done',
  'I (1504) sem: work: LED on 39 us after setup was done',
];
/** setup runs from 264 to 1504 ms (log times); work checks the flag every 100 ms */
export const SIGNAL = { start: 264, done: 1504, flagStart: 1564, checks: 13 };

export const LOG_JOBS_BINARY = [
  'I (283) sem: jobs: job 1 done, give ok',
  'I (283) sem: work: handling job 1',
  'I (303) sem: jobs: job 2 done, give ok',
  'I (323) sem: jobs: job 3 done, give failed (already given)',
  'I (343) sem: jobs: job 4 done, give failed (already given)',
  'I (363) sem: jobs: job 5 done, give failed (already given)',
  'I (383) sem: work: handling job 2',
  'I (1483) sem: work: handled 2 jobs',
];
export const LOG_JOBS_COUNTING = [
  'I (283) sem: jobs: job 1 done, give ok',
  'I (283) sem: work: handling job 1',
  'I (303) sem: jobs: job 2 done, give ok',
  'I (323) sem: jobs: job 3 done, give ok',
  'I (343) sem: jobs: job 4 done, give ok',
  'I (363) sem: jobs: job 5 done, give ok',
  'I (383) sem: work: handling job 2',
  'I (483) sem: work: handling job 3',
  'I (583) sem: work: handling job 4',
  'I (683) sem: work: handling job 5',
  'I (1783) sem: work: handled 5 jobs',
];
export const LOG_KEYS = [
  'I (263) sem: A: in, 1 slot(s) left',
  'I (263) sem: B: in, 0 slot(s) left',
  'I (563) sem: A: out',
  'I (563) sem: B: out',
  'I (563) sem: C: in, 0 slot(s) left',
  'I (563) sem: D: in, 0 slot(s) left',
  'I (863) sem: C: out',
  'I (863) sem: D: out',
];
export const LOG_LOCK = [
  'I (263) sem: low: took the lock',
  'I (293) sem: medium: busy for 1000 ms',
  'I (313) sem: high: needs the lock',
  'I (1293) sem: medium: done',
  'I (1313) sem: low: priority 1, giving it back',
  'I (1313) sem: high: got it after 1004 ms',
];
export const LOG_EMPTY = ['I (263) sem: low: waiting for the lock', 'W (3263) sem: low: no lock after 3 s'];

// ── voiceover ──────────────────────────────────────────────────────────────

export type VoLine = { id: string; scene: SceneId; at: number; text: string; say?: string; pause?: number };
const L = (id: string, scene: SceneId, text: string, say?: string, pause?: number): VoLine => ({ id, scene, at: at(id), text, say, pause });

export const VO: VoLine[] = [
  // 1 · want
  L('w1', 'want', "Let's say you want an LED to come on the moment your program is ready.", undefined, 0.5),
  L('w2', 'want', 'Here, the setup task gets things ready, and that takes it a little over a second.'),
  L('w3', 'want', 'The work task switches the LED on, so it must not start before the setup task is done. And once it is done, the LED should come on straight away.'),

  // 2 · flag (try 1)
  L('f1', 'flag', 'The first thing you might try is a flag, as in the queues video. The setup task sets a flag called setup_done when it has finished.', 'The first thing you might try is a flag, as in the queues video. The setup task sets a flag called setup done, when it has finished.', 1.0),
  L('f2', 'flag', 'The work task checks the flag every hundred milliseconds, and sleeps in between.'),
  L('f3', 'flag', "Let's flash it to the board, and see what we get.", undefined, 0.8),
  L('f4', 'flag', 'The LED did come on, but fifty-seven milliseconds after the setup task was done, and the work task woke up thirteen times just to find out that it was too early.', undefined, 1.0),
  L('f5', 'flag', "Checking more often makes it less late, but it wakes up even more. Checking less often saves wake-ups, but makes it later. There's no good setting.", undefined, 0.6),

  // 3 · binary (try 2)
  L('b1', 'binary', "Here's what you really want: the work task should sleep until the setup task says go, and wake up the moment it does.", undefined, 1.0),
  L('b2', 'binary', 'You know this from restaurants that hand you a buzzer when you order. You sit down and relax, and when your food is ready, the kitchen makes your buzzer go off.', undefined, 0.6),
  L('b3', 'binary', "You don't keep walking back to the counter to ask. A semaphore works exactly like that buzzer."),
  L('b4', 'binary', 'The setup task is the kitchen. When it is done, it gives the semaphore. The work task is you. It takes the semaphore, which means it waits, asleep, until the semaphore has been given.', undefined, 0.6),
  L('b5', 'binary', "Let's flash this version.", undefined, 0.8),
  L('b6', 'binary', "This time, the LED came on thirty-nine microseconds after the setup task was done, and the work task didn't wake up once before that.", undefined, 1.0),
  L('b7', 'binary', 'This kind is called a binary semaphore, because it only has two states: given, or not given. Just like the buzzer: buzzing, or not.', undefined, 0.6),
  L('b8', 'binary', "There's a catch, though. It can only remember one give, and we'll get to that in a moment."),

  // 4 · words (the token box)
  L('t1', 'words', "Before the code, let's pin down what give and take actually mean.", undefined, 1.0),
  // said with each verb as its own beat: run together ("Give puts…, and take takes one out") the cloned voice
  // clipped "Give" and dropped "take" ("…and takes one out")
  L('t2', 'words', 'Picture a semaphore as a box that can hold tokens. Give puts a token into the box, and take takes one out.', 'Picture a semaphore as a box that can hold tokens. Give, puts a token into the box. And take, takes one out.'),
  L('t3', 'words', 'If the box is empty, take waits, asleep, until some task gives a token.', undefined, 0.5),
  L('t4', 'words', "A binary semaphore's box holds one token at most, and it starts out empty. So the first take always waits for a give, and that is what makes it a signal.", undefined, 0.8),
  L('t5', 'words', 'A mutex is the same kind of box, but it starts with its token already inside. That token is the key, and only the task that took it may put it back.', undefined, 0.8),
  L('t6', 'words', 'With a semaphore, any task may give. Here, the setup task gives, and the work task takes.', undefined, 0.6),

  // 5 · code
  L('k1', 'code', "Here's the code. The setup task does its work, and then it calls xSemaphoreGive.", "Here's the code. The setup task does its work, and then it calls X semaphore give.", 1.0),
  L('k2', 'code', 'The work task calls xSemaphoreTake with portMAX_DELAY, so it waits for as long as it takes, and then it switches the LED on.', 'The work task calls X semaphore take, with port max delay, so it waits for as long as it takes, and then it switches the LED on.'),
  L('k3', 'code', "In app_main, we set up the LED pin, and make the semaphore before the tasks start, with xSemaphoreCreateBinary. It takes no arguments, and it returns a handle, or NULL if there's no memory left.", "In app main, we set up the LED pin, and make the semaphore before the tasks start, with X semaphore create binary. It takes no arguments, and it returns a handle, or null if there's no memory left."),

  // 6 · counting
  L('n1', 'counting', "Now for the catch. Let's say there are five jobs, done twenty milliseconds apart, and the work task needs a hundred milliseconds to handle each one.", undefined, 1.0),
  L('n2', 'counting', 'With a binary semaphore, the first give wakes the work task, and the second one waits in the box. But the third, fourth and fifth find the box already full. xSemaphoreGive returns pdFALSE, and those gives are lost.', 'With a binary semaphore, the first give wakes the work task, and the second one waits in the box. But the third, fourth and fifth find the box already full. X semaphore give returns P D false, and those gives are lost.'),
  L('n3', 'counting', 'The work task handled two jobs out of five.'),
  L('n4', 'counting', 'The fix is the other kind of semaphore, the counting kind. Its box can hold many tokens: every give adds one, and every take removes one.', undefined, 0.8),
  L('n4b', 'counting', 'Think of the order tickets in a busy kitchen. Every finished order puts a ticket on the rail, and the waiter takes one ticket per trip, so no order is forgotten.', undefined, 0.6),
  L('n5', 'counting', 'You make it with xSemaphoreCreateCounting. The first number is how many tokens the box can hold, here ten. The second is how many it starts with, here zero, because no jobs are done yet.', 'You make it with X semaphore create counting. The first number is how many tokens the box can hold, here ten. The second is how many it starts with, here zero, because no jobs are done yet.', 0.6),
  L('n6', 'counting', 'This time, every give works, and the work task handles all five jobs, one after another.'),

  // 7 · keys (a few slots)
  L('p1', 'keys', "Counting semaphores have a second use. Let's say there are only two slots for something, and four tasks want one.", undefined, 1.0),
  L('p2', 'keys', "It's like a small car park with two spaces. A car may only drive in when a space is free, and otherwise it waits at the gate. When a car leaves, its space is free again.", undefined, 0.6),
  L('p3', 'keys', 'So this time, the box starts full: two tokens, one for each free space. Taking a token is driving in, and giving it back is driving out.'),
  L('p4', 'keys', 'Each task takes a token, uses its slot for three hundred milliseconds, and gives the token back.', undefined, 0.6),
  L('p5', 'keys', 'Task A and task B get in straight away. Task C and task D wait, asleep, at the gate, until the first two give their tokens back, and then they get in.'),
  L('p6', 'keys', 'uxSemaphoreGetCount tells you how many tokens are in the box right now. After task A got in, there was one left, and after task B got in, there were none.', 'U X semaphore get count tells you how many tokens are in the box right now. After task A got in, there was one left, and after task B got in, there were none.', 0.6),

  // 8 · trap
  L('x1', 'trap', 'Now for the mistake people make with semaphores: using one as a lock.', undefined, 1.0),
  L('x2', 'trap', 'Here are the three tasks from the priority inversion video, run on this board twice: once with the mutex, and once with a binary semaphore as the lock. Because a binary semaphore starts empty, it has to be given once first.'),
  L('x2b', 'trap', 'With the mutex, the low task is raised to priority three while the high task waits, so the medium task cannot get in between, and the high task gets the lock after twenty-three milliseconds.', undefined, 0.6),
  L('x3', 'trap', "With the binary semaphore, nobody raises the low task. The medium task runs its whole second, and the high task waits a thousand and four milliseconds. A semaphore doesn't lend its priority."),
  L('x4', 'trap', 'And if you forget that first give, the box stays empty, and nobody ever gets in. Here, the low task waited three seconds for a token that never came, and then gave up.', undefined, 0.8),
  L('x5', 'trap', 'So, to guard something that tasks share, use a mutex. Use a semaphore to signal, or to count.', undefined, 0.8),

  // 9 · payoff
  L('z1', 'payoff', "A semaphore is a box of tokens. Giving puts a token in, and taking gets one out, or waits while the box is empty. A binary semaphore holds one token, so it's a signal. Counting semaphores hold many, so they can count, or share a few slots. That's a semaphore.", undefined, 0.6),
  L('z2', 'payoff', 'Next up: task notifications.', undefined, 0.8),
];

// ── cues (scene-relative) ──────────────────────────────────────────────────

export const WANT = {
  led: w('w1', 'LED'),
  ready: w('w1', 'ready'),
  setup: w('w2', 'setup'),
  second: w('w2', 'second'),
  work: w('w3', 'work'),
  straight: w('w3', 'straight'),
  captions: [
    { at: at('w1'), text: 'an LED that comes on the moment the program is ready' },
    { at: at('w2'), text: 'the setup task: gets things ready · about 1.2 s' },
    { at: at('w3'), text: 'the work task switches the LED on: not before setup is done · straight away after' },
  ] as Caption[],
};

export const FLAG = {
  code: at('f1'),
  sets: w('f1', 'sits'), // small.en hears the cloned voice's "sets" as "sits" (medium.en: "sets")
  checks: w('f2', 'checks'),
  flash: w('f3', 'flash'),
  log: end('f3'),
  late: w('f4', '57'),
  thirteen: w('f4', '13'),
  more: at('f5'),
  less: w('f5', 'less', 1),
  none: w('f5', 'there'),
  captions: [
    { at: at('f1'), text: 'try 1 · a flag: the setup task sets setup_done when it has finished' },
    { at: at('f2'), text: 'the work task checks it every 100 ms, asleep in between' },
    { at: at('f4'), text: 'the LED came on 57 ms late · the work task woke up 13 times for nothing' },
    { at: at('f5'), text: 'check more often → more wake-ups · less often → later' },
  ] as Caption[],
};

export const BINARY = {
  want: at('b1'),
  restaurant: at('b2'),
  buzzer: w('b2', 'buzzer'),
  relax: w('b2', 'relax'),
  off: w('b2', 'off'),
  wait: w('b3', 'ask'),
  like: w('b3', 'semaphore'),
  kitchen: w('b4', 'kitchen'),
  gives: w('b4', 'gives'),
  you: w('b4', 'you'),
  takes: w('b4', 'takes'),
  asleep: w('b4', 'asleep'),
  flash: w('b5', 'flash'),
  log: end('b5'),
  fifteen: w('b6', '39'),
  once: w('b6', 'once'),
  name: w('b7', 'binary'),
  states: w('b7', 'given'),
  catch: at('b8'),
  captions: [
    { at: at('b1'), text: 'sleep until the setup task says go · wake up the moment it does' },
    { at: at('b2'), text: 'a restaurant buzzer: you wait, the kitchen makes it go off' },
    { at: at('b3'), text: 'no walking back to ask · a semaphore works like the buzzer' },
    { at: at('b4'), text: 'the setup task = the kitchen: gives · the work task = you: takes (waits asleep until given)' },
    { at: at('b6'), text: 'the LED came on 39 µs after the setup task was done · no wake-ups before' },
    { at: at('b7'), text: 'binary semaphore: given, or not given' },
    { at: at('b8'), text: 'the catch: it remembers only one give' },
  ] as Caption[],
};

export const WORDS = {
  intro: at('t1'),
  box: w('t2', 'box'),
  give: w('t2', 'give'),
  take: w('t2', 'take'),
  empty: w('t3', 'empty'),
  waits: w('t3', 'waits'),
  gives: w('t3', 'gives'),
  binary: at('t4'),
  startsEmpty: w('t4', 'empty'),
  signal: w('t4', 'signal'),
  mutex: at('t5'),
  key: w('t5', 'key'),
  only: w('t5', 'only'),
  anyone: at('t6'),
  any: w('t6', 'any'),
  setupGives: w('t6', 'gives'),
  workTakes: w('t6', 'takes'),
  captions: [
    { at: at('t1'), text: 'what give and take mean' },
    { at: at('t2'), text: 'a semaphore = a box of tokens · give: put one in · take: take one out' },
    { at: at('t3'), text: 'box empty → take waits, asleep, until a task gives' },
    { at: at('t4'), text: 'binary semaphore: holds 1 token at most · starts empty → the first take waits' },
    { at: at('t5'), text: 'mutex: starts with its token inside, the key · only the taker puts it back' },
    { at: at('t6'), text: 'semaphore: any task may give · one task gives, another takes' },
  ] as Caption[],
};

export const CODE = {
  give: w('k1', 'X'),
  take: w('k2', 'X'),
  led: w('k2', 'switches'),
  pin: w('k3', 'set'),
  create: w('k3', 'X'),
  nul: w('k3', 'null'),
  captions: [
    { at: at('k1'), text: 'the setup task: its work, then xSemaphoreGive(ready)' },
    { at: at('k2'), text: 'the work task: xSemaphoreTake(ready, portMAX_DELAY), then the LED' },
    { at: at('k3'), text: 'app_main: the LED pin · ready = xSemaphoreCreateBinary(): no arguments, a handle or NULL' },
  ] as Caption[],
};

export const COUNTING = {
  jobs: at('n1'),
  binary: at('n2'),
  third: w('n2', 'third'),
  pdfalse: w('n2', 'P'),
  two: w('n3', 'two'),
  counting: at('n4'),
  adds: w('n4', 'adds'),
  removes: w('n4', 'removes'),
  tickets: at('n4b'),
  rail: w('n4b', 'rail'),
  waiter: w('n4b', 'waiter'),
  make: w('n5', 'X'),
  ten: w('n5', '10'),
  zero: w('n5', 'zero'),
  every: at('n6'),
  five: w('n6', 'five'),
  captions: [
    { at: at('n1'), text: '5 jobs, 20 ms apart · the work task needs 100 ms for each' },
    { at: at('n2'), text: 'binary: give 1 wakes the work task, give 2 waits in the box, gives 3–5 find it full: pdFALSE, lost' },
    { at: at('n3'), text: 'the work task handled 2 of 5' },
    { at: at('n4'), text: 'counting semaphore: a box of many tokens · give +1 · take −1' },
    { at: at('n4b'), text: 'order tickets: one per finished order, the waiter takes one per trip' },
    { at: at('n5'), text: 'xSemaphoreCreateCounting(holds up to 10, starts with 0)' },
    { at: at('n6'), text: 'every give works · the work task handled 5 of 5' },
  ] as Caption[],
};

export const KEYS = {
  two: at('p1'),
  carpark: at('p2'),
  gate: w('p2', 'gate'),
  leaves: w('p2', 'leaves'),
  full: at('p3'),
  tokens: w('p3', 'two'),
  driveIn: w('p3', 'driving'),
  each: at('p4'),
  ab: at('p5'),
  cd: w('p5', 'C'),
  back: w('p5', 'then'),
  count: at('p6'),
  one: w('p6', 'one'),
  none: w('p6', 'none'),
  captions: [
    { at: at('p1'), text: 'two slots, four tasks' },
    { at: at('p2'), text: 'a car park with two spaces: drive in when a space is free, else wait at the gate' },
    { at: at('p3'), text: 'xSemaphoreCreateCounting(2, 2): the box starts full, one token per free space' },
    { at: at('p4'), text: 'take a token · use the slot 300 ms · give it back' },
    { at: at('p5'), text: 'A, B in · C, D wait asleep · then C, D in' },
    { at: at('p6'), text: 'uxSemaphoreGetCount(slots): tokens in the box now' },
  ] as Caption[],
};

export const TRAP = {
  lock: w('x1', 'lock'),
  bug: at('x2'),
  twice: w('x2', 'twice'),
  first: w('x2', 'given'),
  mutex: at('x2b'),
  raised: w('x2b', 'raised'),
  got23: w('x2b', '23'),
  binary: at('x3'),
  nobody: w('x3', 'nobody'),
  whole: w('x3', 'whole'),
  thousand: w('x3', 'milliseconds', 0, -1.0),
  lend: w('x3', 'priority'),
  forget: at('x4'),
  empty: w('x4', 'empty'),
  gave: w('x4', 'gave'),
  rule: at('x5'),
  signal: w('x5', 'signal'),
  captions: [
    { at: at('x1'), text: 'the mistake: a semaphore as a lock' },
    { at: at('x2'), text: 'the three tasks of the priority inversion video, on this board: with the mutex, and with a binary semaphore' },
    { at: at('x2b'), text: 'mutex: the low task raised to 3 while the high task waits → it waited 23 ms' },
    { at: at('x3'), text: 'binary semaphore: nobody raises the low task → the high task waited 1004 ms' },
    { at: at('x4'), text: 'no first give → the box stays empty → nobody gets in' },
    { at: at('x5'), text: 'guard something shared → mutex · signal or count → semaphore' },
  ] as Caption[],
};

/**
 * the priority inversion video's three tasks on the ESP32-S3 (lab v7 mutex, v5 binary semaphore);
 * ms after "low: took the lock" (263), from the log's timestamps (10 ms steps); `waited` is what
 * the high task printed
 */
export const RUN_LOCK_MUTEX: Run = {
  segs: [
    { lane: 'low', from: 0, to: 30, kind: 'run' },
    { lane: 'medium', from: 30, to: 50, kind: 'run' },
    { lane: 'high', from: 50, to: 70, kind: 'wait' },
    { lane: 'low', from: 50, to: 70, kind: 'boost' },
    { lane: 'high', from: 70, to: 85, kind: 'run' },
    { lane: 'medium', from: 85, to: 1050, kind: 'run' },
  ],
  holds: [[0, 70]],
  needs: 50,
  got: 70,
  waited: 23,
  log: [],
  logMs: [],
};
export const RUN_LOCK_BINARY: Run = {
  segs: [
    { lane: 'low', from: 0, to: 30, kind: 'run' },
    { lane: 'medium', from: 30, to: 1030, kind: 'run' },
    { lane: 'high', from: 50, to: 1050, kind: 'wait' },
    { lane: 'low', from: 1030, to: 1050, kind: 'run' },
    { lane: 'high', from: 1050, to: 1065, kind: 'run' },
  ],
  holds: [[0, 1050]],
  needs: 50,
  got: 1050,
  waited: 1004,
  log: [],
  logMs: [],
};
export const LOG_LOCK_MUTEX = [
  'I (263) sem: low: took the lock',
  'I (293) sem: medium: busy for 1000 ms',
  'I (313) sem: high: needs the lock',
  'I (333) sem: low: priority 3, giving it back',
  'I (333) sem: high: got it after 23 ms',
  'I (1313) sem: medium: done',
];

export const PAYOFF = {
  box: w('z1', 'box'),
  give: w('z1', 'puts'),
  take: w('z1', 'out'),
  binary: w('z1', 'binary'),
  counting: w('z1', 'counting'),
  slots: w('z1', 'share'),
  word: w('z1', 'that', 0),
  recap: [
    { at: w('z1', 'that', 0, 1.0), k: 'xSemaphoreGive / xSemaphoreTake', v: 'put a token in · take one out (wait if empty)' },
    { at: w('z1', 'that', 0, 1.35), k: 'xSemaphoreCreateBinary()', v: 'holds 1 token, starts empty: a signal' },
    { at: w('z1', 'that', 0, 1.7), k: 'xSemaphoreCreateCounting(max, start)', v: 'holds many: counts, or shares a few slots' },
    { at: w('z1', 'that', 0, 2.05), k: 'a lock?', v: 'use a mutex (priority inheritance)' },
    { at: w('z2', 'task'), k: 'next', v: 'task notifications' },
  ],
};

/** SFX, cued from the same values as the visuals (absolute seconds) */
const A = (s: SceneId, t: number) => +(sceneStart(s) + t).toFixed(2);
export const SOUND: { t: number; kind: 'tick' | 'thump' | 'clack' | 'buzz' | 'blip'; f?: number; amp?: number }[] = [
  { t: A('want', WANT.led), kind: 'tick', f: 2600, amp: 0.07 },
  { t: A('want', WANT.setup), kind: 'tick', f: 2400, amp: 0.07 },
  { t: A('want', WANT.work), kind: 'tick', f: 2600, amp: 0.07 },
  { t: A('want', WANT.straight), kind: 'blip', amp: 0.05 },
  { t: A('flag', FLAG.code), kind: 'tick', f: 2000, amp: 0.08 },
  { t: A('flag', FLAG.flash), kind: 'thump', amp: 0.14 },
  { t: A('flag', FLAG.late), kind: 'buzz', amp: 0.08 },
  { t: A('binary', BINARY.gives), kind: 'clack', amp: 0.1 },
  { t: A('binary', BINARY.flash), kind: 'thump', amp: 0.14 },
  { t: A('binary', BINARY.fifteen), kind: 'blip', amp: 0.06 },
  { t: A('binary', BINARY.name), kind: 'thump', amp: 0.2 },
  { t: A('code', CODE.give), kind: 'tick', f: 2400, amp: 0.05 },
  { t: A('code', CODE.take), kind: 'tick', f: 2600, amp: 0.05 },
  { t: A('code', CODE.create), kind: 'tick', f: 2800, amp: 0.05 },
  { t: A('binary', BINARY.off), kind: 'blip', amp: 0.05 },
  { t: A('words', WORDS.give), kind: 'clack', amp: 0.08 },
  { t: A('words', WORDS.take), kind: 'clack', amp: 0.08 },
  { t: A('words', WORDS.binary), kind: 'tick', f: 2400, amp: 0.07 },
  { t: A('words', WORDS.mutex), kind: 'tick', f: 2400, amp: 0.07 },
  { t: A('words', WORDS.only), kind: 'tick', f: 3100, amp: 0.05 },
  { t: A('words', WORDS.any), kind: 'tick', f: 2400, amp: 0.07 },
  { t: A('counting', COUNTING.third), kind: 'buzz', amp: 0.07 },
  { t: A('counting', COUNTING.tickets), kind: 'tick', f: 2000, amp: 0.08 },
  { t: A('counting', COUNTING.rail), kind: 'tick', f: 2600, amp: 0.06 },
  { t: A('counting', COUNTING.two), kind: 'buzz', amp: 0.06 },
  { t: A('counting', COUNTING.make), kind: 'tick', f: 2000, amp: 0.08 },
  { t: A('counting', COUNTING.five), kind: 'blip', amp: 0.06 },
  { t: A('keys', KEYS.full), kind: 'clack', amp: 0.1 },
  { t: A('keys', KEYS.ab), kind: 'clack', amp: 0.08 },
  { t: A('keys', KEYS.back), kind: 'clack', amp: 0.08 },
  { t: A('trap', TRAP.thousand), kind: 'buzz', amp: 0.08 },
  { t: A('trap', TRAP.gave), kind: 'buzz', amp: 0.06 },
  { t: A('trap', TRAP.rule), kind: 'thump', amp: 0.16 },
  { t: A('payoff', PAYOFF.box), kind: 'tick', f: 2400, amp: 0.07 },
  { t: A('payoff', PAYOFF.binary), kind: 'tick', f: 2600, amp: 0.07 },
  { t: A('payoff', PAYOFF.counting), kind: 'tick', f: 2800, amp: 0.07 },
  { t: A('payoff', PAYOFF.word), kind: 'thump', amp: 0.2 },
];
