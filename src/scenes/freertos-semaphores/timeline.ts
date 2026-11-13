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
export const VOICE = 'en-US-AndrewMultilingualNeural';

// ── generated: VO plan (node scripts/vo-plan.ts freertos-semaphores) — do not edit by hand ──
export const VO_AT: Record<string, number> = {"w1":0.5,"w2":4.52,"w3":9.56,"f1":1,"f2":9.1,"f3":14.3,"f4":17.7,"f5":26.86,"b1":1,"b2":7.76,"b3":16.36,"b4":22.4,"b5":35.22,"b6":37.38,"b7":45.88,"b8":54.62,"t1":1,"t2":4.92,"t3":11.64,"t4":17.62,"t5":27.66,"t6":37.8,"k1":1,"k2":6.78,"k3":14.96,"n1":1,"n2":10.14,"n3":24.76,"n4":27.92,"n4b":37.7,"n5":47.7,"n6":60.1,"p1":1,"p2":8.3,"p3":19.68,"p4":30.22,"p5":36.64,"p6":47.24,"x1":1,"x2":5.34,"x2b":20,"x3":32.68,"x4":46.76,"x5":58.72,"z1":0.6,"z2":18.8};
export const SCENE_DUR: Record<string, number> = {"want":19.86,"flag":37.46,"binary":61.14,"words":45.88,"code":29.16,"counting":67.62,"keys":58.96,"trap":67.64,"payoff":26.64};
export const VO_WORDS: Record<string, [string, number][]> = {
  w1: [["Let's",0],["say",0.32],["you",0.44],["want",0.56],["an",0.68],["LED",0.78],["to",1.24],["come",1.86],["on",2.06],["the",2.16],["moment",2.26],["your",2.48],["program",2.64],["is",2.98],["ready.",3.18]],
  w2: [["Here,",0],["the",0.66],["setup",0.78],["task",1.04],["gets",1.46],["things",1.74],["ready,",2.02],["and",2.92],["that",3.02],["takes",3.2],["it",3.4],["a",3.56],["little",3.66],["over",3.84],["a",4.1],["second.",4.24]],
  w3: [["The",0],["work",0.22],["task",0.38],["switches",0.68],["the",1.24],["LED",1.48],["on,",1.82],["so",2.68],["it",2.9],["must",3],["not",3.04],["start",3.26],["before",3.54],["the",3.82],["setup",4],["task",4.2],["is",4.54],["done.",4.72],["And",5.48],["once",5.58],["it",5.74],["is",5.86],["done,",5.98],["the",6.84],["LED",6.9],["should",7.36],["come",8],["on",8.2],["straight",8.34],["away.",8.62]],
  f1: [["The",0],["first",0.22],["thing",0.38],["you",0.54],["might",0.66],["try",0.84],["is",1.18],["a",1.3],["flag,",1.46],["as",2.26],["in",2.3],["the",2.42],["cues",2.52],["video.",2.7],["The",3.6],["setup",3.72],["task",3.94],["sets",4.32],["a",4.72],["flag",4.9],["called",5.3],["setup",5.74],["done",6.14],["when",6.46],["it",6.94],["has",7.02],["finished.",7.18]],
  f2: [["The",0],["work",0.22],["task",0.38],["checks",0.68],["the",1],["flag",1.2],["every",1.56],["100",2.1],["milliseconds",2.34],["and",2.78],["sleeps",3.48],["in",3.88],["between.",4.12]],
  f3: [["Let's",0],["flash",0.34],["it",0.58],["to",0.74],["the",0.84],["board",0.92],["and",1.22],["see",1.66],["what",1.92],["we",2.04],["get.",2.16]],
  f4: [["The",0],["LED",0.24],["did",0.58],["come",0.92],["on,",1.14],["but",1.72],["57",1.9],["milliseconds",2.58],["after",3.06],["the",3.44],["setup",3.6],["task",3.8],["was",4.12],["done,",4.28],["and",5],["the",5.16],["work",5.24],["task",5.42],["woke",5.72],["up",5.92],["13",6.1],["times",6.58],["just",7],["to",7.18],["find",7.36],["out",7.56],["that",7.78],["it",7.92],["was",7.98],["too",8.08],["early.",8.26]],
  f5: [["Checking",0],["more",0.36],["often",0.6],["makes",0.96],["it",1.16],["less",1.32],["late,",1.52],["but",2.16],["it",2.32],["wakes",2.42],["up",2.68],["even",2.96],["more.",3.3],["Checking",4.3],["less",4.42],["often",4.72],["saves",5.08],["wakeups,",5.44],["but",6.32],["makes",6.48],["it",6.68],["later.",6.84],["There's",7.7],["no",7.88],["good",8.06],["setting.",8.26]],
  b1: [["Here's",0],["what",0.36],["you",0.44],["really",0.54],["want.",0.76],["The",1.7],["work",1.8],["task",1.98],["should",2.22],["sleep",2.46],["until",2.78],["the",3.1],["setup",3.26],["task",3.44],["says",3.8],["go",4.12],["and",4.46],["wake",5.16],["up",5.32],["the",5.48],["moment",5.58],["it",5.76],["does.",5.92]],
  b2: [["You",0],["know",0.24],["this",0.36],["from",0.5],["restaurants",0.68],["that",1.14],["hand",1.4],["you",1.64],["a",1.8],["buzzer",1.94],["when",2.28],["you",2.4],["order.",2.56],["You",3.38],["sit",3.44],["down",3.64],["and",3.98],["relax,",4.16],["and",4.96],["when",5.14],["your",5.24],["food",5.38],["is",5.62],["ready,",5.78],["the",6.46],["kitchen",6.58],["makes",6.82],["your",7.08],["buzzer",7.24],["go",7.56],["off.",7.72]],
  b3: [["You",0],["don't",0.22],["keep",0.38],["walking",0.5],["back",0.8],["to",1.08],["the",1.24],["counter",1.34],["to",1.6],["ask.",1.98],["A",3.06],["semaphore",3.06],["works",3.48],["exactly",3.84],["like",4.36],["that",4.76],["buzzer.",5]],
  b4: [["The",0],["setup",0.24],["task",0.44],["is",0.92],["the",1.44],["kitchen.",1.6],["When",2.44],["it",2.48],["is",2.54],["done,",2.7],["it",3.4],["gives",3.52],["the",3.72],["semaphore.",3.9],["The",5.1],["work",5.2],["task",5.36],["is",5.68],["you.",5.94],["It",6.64],["takes",6.68],["the",6.88],["semaphore,",7.08],["which",8.18],["means",8.26],["it",8.46],["waits",8.62],["asleep",9.04],["until",10],["the",10.8],["semaphore",10.98],["has",11.46],["been",11.6],["given.",11.76]],
  b5: [["Let's",0],["flash",0.34],["this",0.6],["version.",0.84]],
  b6: [["This",0],["time,",0.3],["the",1.16],["LED",1.26],["came",1.56],["on",1.98],["39",2.18],["microseconds",2.86],["after",3.56],["the",3.9],["setup",4.08],["task",4.26],["was",4.58],["done",4.76],["and",5.08],["the",5.68],["work",5.78],["task",5.98],["didn't",6.38],["wake",6.72],["up",6.84],["once",7.06],["before",7.24],["that.",7.6]],
  b7: [["This",0],["kind",0.28],["is",0.5],["called",0.66],["a",0.78],["binary",0.96],["semaphore",1.32],["because",2.02],["it",2.32],["only",2.42],["has",2.6],["two",2.9],["states",3.2],["given",3.68],["or",4.52],["not",5.08],["given",5.34],["just",5.68],["like",6.22],["the",6.36],["buzzer",6.46],["buzzing",6.9],["or",7.56],["not",7.82]],
  b8: [["There's",0],["a",0.28],["catch,",0.36],["though.",0.78],["It",1.42],["can",1.52],["only",1.62],["remember",1.86],["one",2.24],["give,",2.62],["and",3.42],["we'll",3.58],["get",3.76],["to",3.9],["that",4.02],["in",4.16],["a",4.26],["moment.",4.34]],
  t1: [["Before",0],["the",0.38],["code,",0.52],["let's",1.2],["pin",1.44],["down",1.56],["what",1.82],["give",2.06],["and",2.32],["take",2.48],["actually",2.64],["mean.",3.04]],
  t2: [["Picture",0],["a",0.36],["semaphore",0.54],["as",1.12],["a",1.46],["box",1.68],["that",1.92],["can",2.22],["hold",2.3],["tokens.",2.54],["Give",3.64],["puts",3.64],["a",3.84],["token",3.98],["into",4.22],["the",4.4],["box",4.52],["and",4.94],["take",5.4],["takes",5.58],["one",5.8],["out.",5.98]],
  t3: [["If",0],["the",0.24],["box",0.36],["is",0.64],["empty,",0.86],["take",1.7],["waits",1.8],["asleep",2.24],["until",3.14],["some",3.82],["task",4.08],["gives",4.54],["a",4.78],["token.",4.94]],
  t4: [["A",0],["binary",0.22],["semaphores",0.52],["box",1.1],["holds",1.48],["one",1.88],["token",2.36],["at",2.72],["most,",2.88],["and",3.82],["it",3.86],["starts",3.96],["out",4.22],["empty.",4.46],["So",5.28],["the",5.38],["first",5.5],["take",5.72],["always",5.92],["waits",6.38],["for",6.72],["a",6.94],["give,",7.08],["and",7.8],["that",7.96],["is",8.1],["what",8.2],["makes",8.42],["it",8.72],["a",8.9],["signal.",9.04]],
  t5: [["A",0],["mutex",0.22],["is",0.68],["the",1.02],["same",1.18],["kind",1.44],["of",1.66],["box,",1.8],["but",2.54],["it",2.7],["starts",2.8],["with",3.02],["its",3.2],["token",3.34],["already",3.66],["inside.",4.18],["That",5.38],["token",5.46],["is",5.88],["the",6.22],["key,",6.38],["and",7.3],["only",7.48],["the",7.68],["task",7.88],["that",8.28],["took",8.54],["it",8.72],["may",8.84],["put",9.02],["it",9.2],["back.",9.3]],
  t6: [["With",0],["a",0.24],["semaphore,",0.38],["any",1.3],["task",1.5],["may",1.96],["give.",2.22],["Here,",3.34],["the",3.66],["setup",3.78],["task",3.96],["gives,",4.34],["and",5.14],["the",5.24],["work",5.32],["task",5.48],["takes.",5.76]],
  k1: [["Here's",0],["the",0.36],["code.",0.46],["The",1.16],["setup",1.3],["task",1.52],["does",1.96],["its",2.26],["work",2.4],["and",2.8],["then",3.34],["it",3.42],["calls",3.52],["X",3.92],["semaphore",4.32],["give.",4.9]],
  k2: [["The",0],["work",0.24],["task",0.36],["calls",0.66],["X",1.08],["semaphore",1.46],["take",2.14],["with",2.48],["poor",2.94],["max",3.16],["delay",3.42],["so",3.8],["it",4.46],["waits",4.58],["for",4.74],["as",4.94],["long",5.04],["as",5.22],["it",5.34],["takes",5.44],["and",5.74],["then",6.22],["it",6.3],["switches",6.4],["the",6.72],["LED",6.94],["on.",7.18]],
  k3: [["In",0],["App",0.28],["main,",0.44],["we",1.04],["set",1.22],["up",1.36],["the",1.5],["LED",1.62],["pin",1.92],["and",2.4],["make",3.02],["the",3.14],["semaphore",3.3],["before",3.82],["the",4.1],["task",4.26],["start",4.5],["with",4.84],["X",5.44],["semaphore",5.76],["create",6.36],["binary.",6.64],["It",7.64],["takes",7.74],["no",7.92],["arguments",8.18],["and",9.12],["it",9.4],["returns",9.48],["a",9.8],["handle",9.98],["or",10.38],["null",11.04],["if",11.34],["there's",11.7],["no",11.9],["memory",12.04],["left.",12.3]],
  n1: [["Now",0],["for",0.28],["the",0.44],["catch.",0.54],["Let's",1.42],["say",1.58],["there",1.7],["are",1.82],["five",1.92],["jobs",2.28],["done",2.84],["20",3.38],["milliseconds",4],["apart,",4.42],["and",5.36],["the",5.46],["work",5.54],["task",5.7],["needs",6.06],["100",6.38],["milliseconds",6.86],["to",7.38],["handle",7.72],["each",7.96],["one.",8.24]],
  n2: [["With",0],["a",0.24],["binary",0.36],["semaphore,",0.7],["the",1.68],["first",1.76],["give",2.04],["wakes",2.32],["the",2.72],["work",2.92],["task",3.14],["and",3.46],["the",4.02],["second",4.14],["one",4.42],["waits",4.74],["in",5.04],["the",5.22],["box.",5.28],["For",6.14],["the",6.24],["third,",6.38],["fourth",7.1],["and",7.4],["fifth",7.64],["find",7.98],["a",8.3],["box",8.42],["already",8.68],["full.",8.96],["X",9.88],["semaphore,",10],["give",11.12],["returns",11.14],["PD",11.56],["false,",11.96],["and",13.06],["those",13.24],["gives",13.46],["are",13.64],["lost.",13.78]],
  n3: [["The",0],["work",0.22],["task",0.38],["handled",0.7],["two",1.02],["jobs",1.4],["out",1.82],["of",2],["five.",2.1]],
  n4: [["The",0],["fix",0.28],["is",0.48],["the",0.92],["other",1.1],["kind",1.4],["of",1.56],["semaphore,",1.72],["the",2.62],["counting",2.64],["kind.",2.92],["Its",3.8],["box",3.94],["can",4.18],["hold",4.38],["many",4.64],["tokens,",5.1],["every",6.24],["give",6.46],["adds",6.68],["one,",6.98],["and",7.84],["every",7.94],["take",8.28],["removes",8.5],["one.",8.8]],
  n4b: [["Think",0],["of",0.32],["the",0.46],["order",0.6],["tickets",0.78],["in",1.24],["a",1.68],["busy",1.82],["kitchen.",2.04],["Every",3.08],["finished",3.22],["order",3.58],["puts",3.94],["a",4.18],["ticket",4.32],["on",4.5],["the",4.68],["rail,",4.78],["and",5.48],["the",5.66],["waiter",5.78],["takes",6.04],["one",6.42],["ticket",6.84],["per",7.18],["trip,",7.36],["so",8.12],["no",8.34],["order",8.66],["is",8.9],["forgotten.",9.12]],
  n5: [["You",0],["make",0.22],["it",0.36],["with",0.5],["X",0.68],["semaphore",1.08],["create",1.92],["counting.",2.42],["The",3.34],["first",3.42],["number",3.6],["is",3.86],["how",4.18],["many",4.38],["tokens",4.6],["the",4.94],["box",5.12],["can",5.34],["hold.",5.52],["Here",6.44],["10.",6.5],["The",7.34],["second",7.44],["is",7.68],["how",7.86],["many",8.06],["it",8.26],["starts",8.42],["with.",8.68],["Here",9.34],["zero",9.46],["because",9.86],["no",10.5],["jobs",10.88],["are",11.18],["done",11.34],["yet.",11.52]],
  n6: [["This",0],["time,",0.26],["every",0.86],["give",1.2],["works",1.4],["and",1.76],["the",2.34],["work",2.44],["task",2.64],["handles",2.94],["all",3.32],["five",3.64],["jobs,",3.94],["one",4.74],["after",4.98],["another.",5.2]],
  p1: [["Counting",0],["semaphores",0.46],["have",1.02],["a",1.38],["second",1.52],["use.",1.78],["Let's",2.76],["say",2.9],["there",3.02],["are",3.16],["only",3.3],["two",3.58],["slots",3.9],["for",4.32],["something",4.52],["and",4.9],["four",5.5],["tasks",5.84],["want",6.2],["one.",6.46]],
  p2: [["It's",0],["like",0.26],["a",0.34],["small",0.44],["car",0.68],["park",0.96],["with",1.26],["two",1.48],["spaces.",1.74],["A",2.98],["car",2.98],["may",3.14],["only",3.3],["drive",3.56],["in",3.94],["when",4.16],["a",4.3],["space",4.58],["is",4.64],["free",4.9],["and",5.34],["otherwise",5.96],["it",6.38],["waits",6.58],["at",6.82],["the",7],["gate.",7.1],["When",7.88],["a",7.96],["car",8.08],["leaves,",8.26],["its",9.14],["space",9.24],["is",9.64],["free",10.12],["again.",10.48]],
  p3: [["So",0],["this",0.26],["time,",0.42],["the",1.04],["box",1.18],["starts",1.4],["full,",1.64],["two",2.5],["tokens,",2.68],["one",3.62],["for",3.82],["each",4.06],["free",4.4],["space.",4.7],["Taking",5.84],["a",6.02],["token",6.18],["is",6.54],["driving",6.9],["in,",7.3],["and",8.02],["giving",8.28],["it",8.5],["back",8.7],["is",8.98],["driving",9.24],["out.",9.58]],
  p4: [["Each",0],["task",0.3],["takes",0.7],["a",1],["token,",1.2],["uses",1.92],["its",2.22],["slot",2.48],["for",2.84],["300",3.12],["milliseconds,",3.8],["and",4.74],["gives",4.94],["the",5.08],["token",5.24],["back.",5.5]],
  p5: [["Task",0],["A",0.42],["and",0.78],["Task",1.14],["B",1.58],["get",1.76],["in",1.9],["straight",2],["away.",2.2],["Task",3.2],["C",3.28],["and",3.6],["Task",3.82],["D",4.14],["wait,",4.36],["asleep",5.12],["at",5.56],["the",5.98],["gate,",6.1],["until",6.76],["the",7.1],["first",7.24],["two",7.4],["give",7.76],["their",8.1],["tokens",8.3],["back",8.6],["and",8.98],["then",9.42],["they",9.56],["get",9.68],["in.",9.8]],
  p6: [["ux",0],["semaphore",0.52],["git",1.14],["count",1.58],["tells",1.94],["you",2.24],["how",2.44],["many",2.64],["tokens",2.86],["are",3.24],["in",3.4],["a",3.48],["box",3.54],["right",3.78],["now",4],["after",4.5],["task",4.96],["a",5.36],["got",5.6],["in",5.82],["there",6.1],["was",6.48],["one",6.6],["left",6.9],["and",7.26],["after",7.88],["task",8.24],["b",8.5],["got",8.62],["in",8.8],["there",9.08],["were",9.42],["none",9.52]],
  x1: [["Now",0],["for",0.26],["the",0.4],["mistake",0.5],["people",0.74],["make",1.06],["with",1.34],["semaphores,",1.5],["using",2.74],["one",3.02],["as",3.28],["a",3.42],["lock.",3.52]],
  x2: [["Here",0],["are",0.26],["the",0.38],["three",0.48],["tasks",0.88],["from",1.3],["the",1.52],["priority",1.66],["inversion",2.08],["video.",2.54],["Run",3.64],["on",3.74],["this",3.98],["board",4.18],["twice.",4.46],["Once",5.72],["with",5.84],["the",5.96],["mutex",6.1],["and",6.56],["once",7.08],["with",7.28],["a",7.44],["binary",7.6],["semaphore",7.96],["as",8.54],["the",8.66],["lock.",8.8],["Because",9.62],["a",9.88],["binary",10.08],["semaphore",10.42],["starts",11.16],["empty,",11.64],["it",12.52],["has",12.74],["to",12.92],["be",13.04],["given",13.12],["once",13.34],["first.",13.68]],
  x2b: [["With",0],["the",0.26],["mutex,",0.4],["the",1.26],["low",1.34],["task",1.58],["is",2.1],["raised",2.58],["to",2.96],["priority",3.24],["3",3.48],["while",4.12],["the",4.54],["high",4.68],["task",4.92],["waits.",5.28],["So",6.16],["the",6.34],["medium",6.46],["task",6.76],["cannot",7.18],["get",7.46],["in",7.84],["between",7.96],["and",8.32],["the",9.04],["high",9.12],["task",9.34],["gets",9.86],["the",10.28],["lock",10.48],["after",10.8],["23",11.18],["milliseconds.",11.64]],
  x3: [["With",0],["the",0.24],["binary",0.38],["semaphore,",0.7],["nobody",1.9],["raises",2.08],["the",2.64],["low",2.94],["task.",3.14],["The",4.16],["medium",4.26],["task",4.56],["runs",5.14],["its",5.6],["whole",6.04],["second,",6.4],["and",7.26],["the",7.44],["high",7.54],["task",7.74],["waits",8.14],["a",8.38],["thousand",8.68],["and",9.2],["four",9.52],["milliseconds.",9.98],["A",11.22],["semaphore",11.32],["doesn't",11.9],["lend",12.48],["its",12.68],["priority.",12.86]],
  x4: [["And",0],["if",0.2],["you",0.3],["forget",0.42],["that",0.66],["first",0.88],["give,",1.24],["the",2.14],["box",2.22],["stays",2.52],["empty",2.88],["and",3.3],["nobody",3.9],["ever",4.16],["gets",4.38],["in.",4.58],["Here,",5.22],["the",5.94],["low",6.04],["task",6.24],["waited",6.66],["three",6.9],["seconds",7.52],["for",8.06],["a",8.36],["token",8.46],["that",8.76],["never",9.2],["came",9.48],["and",9.88],["then",10.48],["gave",10.64],["up.",10.88]],
  x5: [["So,",0],["to",0.5],["guard",0.76],["something",0.96],["that",1.22],["taskshare,",1.44],["use",2.48],["a",2.64],["mutex.",2.78],["Use",4.06],["a",4.16],["semaphore",4.32],["to",4.84],["signal",5.04],["or",5.48],["to",6.16],["count.",6.24]],
  z1: [["A",0],["semaphore",0.3],["is",0.8],["a",1.04],["box",1.2],["of",1.42],["tokens.",1.64],["Giving",2.72],["puts",2.78],["a",2.98],["token",3.16],["in",3.36],["and",3.62],["taking",4.1],["gets",4.34],["one",4.54],["out",4.8],["or",5.12],["waits",5.66],["while",5.88],["the",6.06],["box",6.18],["is",6.44],["empty.",6.62],["A",7.46],["binary",7.54],["semaphore",7.88],["holds",8.54],["one",8.84],["token",9.18],["so",9.6],["it's",10.2],["a",10.36],["signal.",10.54],["Counting",11.4],["semaphores",11.6],["hold",12.18],["many",12.5],["so",12.96],["they",13.62],["can",13.76],["count",13.9],["or",14.32],["share",14.88],["a",15.14],["few",15.28],["slots.",15.44],["That's",16.44],["a",16.74],["semaphore.",16.82]],
  z2: [["Next",0],["up,",0.3],["task",1.08],["notifications.",1.2]],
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
  L('t2', 'words', 'Picture a semaphore as a box that can hold tokens. Give puts a token into the box, and take takes one out.'),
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
  sets: w('f1', 'sets'),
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
