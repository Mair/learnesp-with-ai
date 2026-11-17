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
export const VO_AT: Record<string, number> = {"w1":0.5,"w2":4.18,"w3":9.04,"f1":1,"f2":9.6,"f3":14.5,"f4":18.14,"f5":27.2,"b1":1,"b2":8.78,"b3":17.64,"b4":23.36,"b5":36.68,"b6":39.16,"b7":47.88,"b8":57.58,"t1":1,"t2":4.7,"t3":13.6,"t4":18.66,"t5":28.6,"t6":38.86,"k1":1,"k2":7.08,"k3":16.42,"n1":1,"n2":10.1,"n3":25.46,"n4":28.8,"n4b":38.1,"n5":47.46,"n6":59.9,"p1":1,"p2":8.4,"p3":19.82,"p4":29.48,"p5":35.96,"p6":45.7,"x1":1,"x2":5.64,"x2b":20.02,"x3":32.22,"x4":44.7,"x5":55.66,"z1":0.6,"z2":19.5};
export const SCENE_DUR: Record<string, number> = {"want":18.92,"flag":37.74,"binary":64.2,"words":47.06,"code":30.42,"counting":66.96,"keys":56.74,"trap":64.1,"payoff":27.36};
export const VO_WORDS: Record<string, [string, number][]> = {
  w1: [["Let's",0],["say",0.32],["you",0.44],["want",0.56],["an",0.74],["LED",0.86],["to",1.14],["come",1.4],["on",1.52],["the",1.68],["moment",1.76],["your",2.04],["program",2.26],["is",2.58],["ready.",2.76]],
  w2: [["Here,",0],["the",0.52],["setup",0.64],["task",0.84],["gets",1.26],["things",1.64],["ready,",1.84],["and",2.68],["that",2.74],["takes",2.86],["it",3.16],["a",3.3],["little",3.44],["over",3.56],["a",3.86],["second.",4.04]],
  w3: [["the",0],["work",0.28],["tasks",0.52],["which",0.98],["is",1.28],["the",1.42],["LED",1.58],["on",1.9],["so",2.2],["it",2.72],["must",2.86],["not",2.98],["start",3.18],["before",3.48],["the",3.76],["setup",4.04],["task",4.22],["is",4.6],["done",4.78],["and",5.12],["once",5.82],["it",6.02],["is",6.14],["done",6.3],["the",6.58],["LED",6.92],["should",7.26],["come",7.54],["on",7.74],["straight",7.92],["away",8.12]],
  f1: [["The",0],["first",0.28],["thing",0.5],["you",0.7],["might",0.84],["try",0.98],["is",1.22],["a",1.36],["flag,",1.5],["as",2.22],["in",2.22],["the",2.38],["Cues",2.58],["video.",2.76],["The",3.78],["setup",3.96],["task",4.18],["sets",4.66],["a",5.12],["flag",5.34],["called",5.7],["setupDone",6.22],["when",6.8],["it",7.34],["is",7.44],["finished.",7.6]],
  f2: [["The",0],["word",0.18],["task",0.36],["ticks",0.72],["the",1],["flag",1.18],["every",1.46],["hundred",1.82],["milliseconds",2.06],["and",2.6],["sleeps",3.28],["in",3.62],["between.",3.82]],
  f3: [["Let's",0],["flash",0.44],["it",0.68],["to",0.82],["the",0.96],["board",1.1],["and",1.36],["see",1.86],["what",2.1],["we",2.24],["get.",2.38]],
  f4: [["The",0],["LED",0.28],["did",0.6],["come",0.9],["on",1.18],["but",1.5],["57",1.68],["milliseconds",2.3],["after",2.84],["the",3.34],["setup",3.52],["task",3.72],["was",4],["done",4.2],["and",4.5],["the",5.04],["work",5.18],["task",5.34],["woke",5.6],["up",5.82],["13",6.08],["times",6.42],["just",6.88],["to",7.1],["find",7.26],["out",7.46],["that",7.68],["it",7.78],["was",7.88],["too",8],["early.",8.16]],
  f5: [["Checking",0],["more",0.4],["often",0.56],["makes",0.84],["it",1.1],["less",1.24],["late",1.4],["but",1.7],["it",1.88],["wakes",2.02],["up",2.2],["even",2.44],["more.",2.74],["Checking",3.76],["less",4.02],["often",4.3],["saves",4.74],["wake",5.16],["-ups,",5.48],["but",6.1],["makes",6.26],["it",6.54],["later.",6.74],["There's",7.52],["no",7.74],["good",7.88],["setting.",8.12]],
  b1: [["Here's",0],["what",0.32],["you",0.42],["really",0.56],["want.",0.88],["The",1.76],["word",1.92],["task",2.1],["should",2.56],["sleep",3.02],["until",3.34],["the",3.62],["setup",3.86],["task",4.06],["says",4.48],["go",4.86],["and",5.22],["wake",5.82],["up",6.04],["the",6.26],["moment",6.42],["it",6.68],["does.",6.9]],
  b2: [["You",0],["know",0.18],["this",0.36],["from",0.52],["restaurants",0.72],["that",1.24],["hand",1.44],["you",1.72],["a",1.86],["buzzer",2.02],["when",2.32],["you",2.5],["order.",2.66],["You",3.6],["sit",3.68],["down",3.9],["and",4.14],["relax",4.3],["and",4.64],["when",5.2],["your",5.34],["food",5.46],["is",5.64],["ready",5.82],["the",6.08],["kitchen",6.6],["makes",6.94],["your",7.28],["buzzer",7.48],["go",7.86],["off.",8.02]],
  b3: [["You",0],["don't",0.18],["keep",0.44],["walking",0.58],["back",0.9],["to",1.14],["the",1.32],["counter",1.46],["to",1.72],["ask.",1.94],["The",2.78],["semaphore",2.94],["works",3.38],["exactly",3.7],["like",4.22],["that",4.56],["buzzer.",4.72]],
  b4: [["The",0],["setup",0.38],["task",0.72],["is",1.2],["the",1.52],["kitchen.",1.74],["When",2.72],["it",2.84],["is",2.94],["done,",3.14],["it",3.5],["gives",3.7],["the",3.92],["semaphore.",4.2],["The",5.26],["woke",5.42],["task",5.62],["is",6],["you.",6.3],["It",7.42],["takes",7.56],["the",7.8],["semaphore,",7.96],["which",8.6],["means",8.7],["it",8.96],["waits",9.16],["asleep",9.62],["until",10.4],["the",11.12],["semaphore",11.4],["has",11.82],["been",12.02],["given.",12.22]],
  b5: [["Let's",0],["flash",0.44],["this",0.74],["version.",1.06]],
  b6: [["This",0],["time",0.34],["the",0.66],["LED",0.98],["came",1.3],["on",1.62],["39",1.8],["microseconds",2.34],["after",3.18],["the",3.6],["setup",3.84],["task",4.06],["was",4.44],["done",4.62],["and",4.92],["the",5.48],["work",5.62],["task",5.8],["didn't",6.22],["wake",6.76],["up",6.88],["once",7.2],["before",7.42],["that.",7.8]],
  b7: [["This",0],["kind",0.32],["is",0.56],["called",0.74],["a",0.96],["binary",1.14],["semaphore",1.44],["because",2.08],["it",2.78],["only",2.94],["has",3.18],["two",3.46],["states,",3.76],["given",4.78],["or",4.94],["not",5.44],["given,",5.66],["just",6.54],["like",6.86],["the",7.06],["buzzer,",7.22],["buzzing",8.1],["or",8.36],["not.",8.82]],
  b8: [["There's",0],["a",0.38],["catch",0.46],["though,",0.74],["it",1.48],["can",1.56],["only",1.72],["remember",1.94],["one",2.32],["GIF,",2.7],["and",3.44],["we'll",3.48],["get",3.64],["to",3.76],["that",3.9],["in",4.1],["a",4.24],["moment.",4.36]],
  t1: [["Before",0],["the",0.34],["code,",0.56],["let's",1.02],["pin",1.2],["down",1.32],["what",1.56],["give",1.78],["and",2],["take",2.18],["actually",2.38],["mean.",2.8]],
  t2: [["Picture",0],["a",0.38],["semaphore",0.64],["as",1.1],["a",1.28],["box",1.46],["that",1.74],["can",1.98],["hold",2.14],["tokens,",2.48],["give",3.74],["puts",3.96],["a",4.7],["token",4.9],["into",5.16],["the",5.42],["box",5.64],["and",5.98],["take",6.78],["takes",7.12],["one",7.88],["out.",8.08]],
  t3: [["If",0],["the",0.18],["box",0.32],["is",0.5],["empty,",0.68],["take",1.38],["weights",1.5],["asleep",1.84],["until",2.36],["some",2.94],["task",3.22],["gives",3.6],["the",3.84],["token.",4]],
  t4: [["A",0],["binary",0.32],["Simiforce",0.64],["box",1.22],["holds",1.6],["one",2.02],["token",2.3],["at",2.68],["most",2.84],["and",3.18],["it",3.68],["starts",3.82],["out",4.1],["empty,",4.34],["so",5.24],["the",5.38],["first",5.54],["take",5.74],["always",6.1],["waits",6.58],["for",6.94],["a",7.16],["give",7.32],["and",7.46],["that",7.98],["is",8.12],["what",8.22],["makes",8.38],["it",8.62],["a",8.74],["signal.",8.86]],
  t5: [["A",0],["mutex",0.32],["is",0.78],["the",1.02],["same",1.14],["kind",1.36],["of",1.58],["box,",1.8],["but",2.56],["it",2.74],["starts",2.9],["with",3.24],["its",3.44],["token",3.62],["already",3.98],["inside.",4.46],["That",5.76],["token",5.92],["is",6.24],["the",6.42],["key,",6.58],["and",7.32],["only",7.46],["the",7.72],["task",7.94],["that",8.18],["took",8.42],["it",8.58],["may",8.82],["put",9.08],["it",9.24],["back.",9.44]],
  t6: [["With",0],["the",0.3],["semaphore,",0.5],["any",1.48],["task",1.64],["may",2],["give.",2.24],["Here",3.16],["the",3.34],["setup",3.58],["task",3.8],["gives,",4.16],["and",4.94],["the",5.08],["work",5.22],["task",5.38],["takes.",5.7]],
  k1: [["Here's",0],["the",0.34],["code.",0.46],["The",1.36],["setup",1.52],["task",1.72],["does",2.14],["its",2.46],["work",2.62],["and",2.96],["then",3.38],["it",3.48],["calls",3.6],["Xsema4KIF.",4.04]],
  k2: [["The",0],["work",0.3],["task",0.48],["calls",0.9],["XM",1.48],["a",2],["foretake",2.14],["with",2.62],["port",3.14],["max",3.42],["delay,",3.64],["so",4.6],["it",4.7],["waits",4.84],["for",5.06],["as",5.3],["long",5.42],["as",5.6],["it",5.74],["takes,",5.94],["and",6.84],["then",7.04],["it",7.3],["switches",7.58],["the",7.9],["LED",8.12],["on.",8.42]],
  k3: [["In",0],["at",0.24],["main,",0.36],["we",1.18],["set",1.3],["up",1.48],["the",1.62],["LED",1.74],["pin",2.06],["and",2.42],["make",2.92],["the",3.12],["semaphore",3.38],["before",3.82],["the",4.14],["tasks",4.42],["start",4.66],["with",5.14],["X",5.7],["semaphore",6.06],["create",6.62],["binary.",6.94],["It",8],["takes",8.02],["no",8.24],["arguments",8.5],["and",8.94],["it",9.5],["returns",9.6],["a",9.96],["handle",10.14],["or",10.46],["null",10.9],["if",11.18],["there's",11.42],["no",11.6],["memory",11.72],["left.",12.06]],
  n1: [["Now",0],["for",0.22],["the",0.44],["catch.",0.56],["Let's",1.56],["say",1.84],["there",2.02],["are",2.18],["five",2.4],["jobs",2.6],["done",3.08],["20",3.64],["milliseconds",4.06],["apart",4.48],["and",4.98],["the",5.4],["work",5.54],["task",5.7],["needs",6.06],["a",6.44],["hundred",6.6],["milliseconds",6.88],["to",7.32],["handle",7.68],["each",7.92],["one.",8.18]],
  n2: [["With",0],["a",0.3],["binary",0.52],["semaphore,",0.82],["the",1.9],["first",2.02],["give",2.26],["wakes",2.54],["the",3.08],["work",3.3],["task",3.46],["and",3.82],["the",4.32],["second",4.5],["one",4.7],["waits",5],["in",5.32],["the",5.54],["box,",5.7],["but",6.56],["the",6.68],["third,",6.9],["fourth",7.54],["and",7.74],["fifth",8.12],["find",8.48],["the",8.88],["box",9.06],["already",9.28],["full.",9.7],["X",10.74],["semaphore",10.92],["give",11.46],["returns",11.68],["PD",12.22],["false,",12.6],["and",13.5],["those",13.74],["gives",13.98],["are",14.24],["lost.",14.44]],
  n3: [["The",0],["word",0.18],["task",0.38],["handled",0.72],["two",1.04],["jobs",1.34],["out",1.76],["of",2.06],["five.",2.28]],
  n4: [["The",0],["fix",0.3],["is",0.52],["the",0.8],["other",0.96],["kind",1.12],["of",1.36],["semaphore,",1.5],["the",2.42],["counting",2.58],["kind.",2.86],["Its",3.76],["box",3.9],["can",4.2],["hold",4.46],["many",4.68],["tokens,",5.04],["every",6.06],["give",6.28],["adds",6.56],["one",6.84],["and",7.12],["every",7.36],["take",7.62],["removes",7.98],["one.",8.4]],
  n4b: [["Think",0],["of",0.26],["the",0.48],["order",0.62],["tickets",0.78],["in",1.12],["a",1.32],["busy",1.42],["kitchen.",1.64],["Every",2.64],["finished",2.82],["order",3.16],["puts",3.42],["a",3.66],["ticket",3.82],["on",4],["the",4.16],["rail",4.3],["and",4.52],["the",5.06],["waiter",5.22],["takes",5.42],["one",5.8],["ticket",6.1],["per",6.36],["trip,",6.56],["so",7.44],["no",7.56],["order",7.88],["is",8.26],["forgotten.",8.42]],
  n5: [["You",0],["make",0.24],["it",0.46],["with",0.58],["X",0.74],["semaphore,",1.02],["create",1.76],["counting.",1.98],["The",3.06],["first",3.2],["number",3.46],["is",3.8],["how",3.98],["many",4.22],["tokens",4.4],["the",4.82],["box",4.98],["can",5.16],["hold,",5.38],["here",6.08],["10.",6.16],["The",7.02],["second",7.2],["is",7.46],["how",7.64],["many",7.84],["it",8.02],["starts",8.16],["with,",8.5],["here",9.02],["0.",9.22],["Because",10.24],["no",10.52],["jobs",10.82],["are",11.16],["done",11.38],["yet.",11.56]],
  n6: [["This",0],["time",0.34],["every",0.64],["give",1],["works",1.24],["and",1.66],["the",1.98],["work",2.14],["task",2.3],["handles",2.68],["all",3.1],["five",3.4],["jobs",3.72],["one",4.14],["after",4.44],["another.",4.74]],
  p1: [["Counting",0],["semaphores",0.58],["have",1.04],["a",1.24],["second",1.42],["use.",1.7],["Let's",2.64],["say",2.9],["there",3.1],["are",3.46],["only",3.6],["two",3.86],["slots",4.12],["for",4.44],["something",4.66],["and",5.04],["four",5.48],["tasks",5.76],["want",6.2],["one.",6.46]],
  p2: [["It's",0],["like",0.3],["a",0.42],["small",0.56],["car",0.86],["park",1.14],["with",1.46],["two",1.68],["spaces.",1.96],["A",3.28],["car",3.34],["may",3.58],["only",3.76],["drive",3.96],["in",4.24],["when",4.42],["a",4.58],["space",4.7],["is",4.98],["free",5.16],["and",5.5],["otherwise",5.92],["it",6.22],["waits",6.52],["at",6.74],["the",7],["gate.",7.14],["When",8.16],["a",8.28],["car",8.42],["leaves,",8.62],["its",9.58],["space",9.68],["is",10],["free",10.24],["again.",10.46]],
  p3: [["So",0],["this",0.26],["time",0.42],["the",0.74],["box",1.28],["starts",1.46],["full,",1.8],["two",2.64],["tokens,",2.8],["one",3.72],["for",3.82],["each",4.04],["free",4.2],["space.",4.4],["Taking",5.56],["a",5.74],["token",5.94],["is",6.18],["driving",6.36],["in",6.7],["and",7.04],["giving",7.6],["it",7.82],["back",8],["is",8.2],["driving",8.42],["out.",8.78]],
  p4: [["Each",0],["task",0.28],["takes",0.7],["a",1.02],["token,",1.22],["uses",2.02],["its",2.38],["slot",2.6],["for",2.88],["300",3.08],["milliseconds",3.62],["and",4.14],["gives",4.82],["the",5.02],["token",5.26],["back.",5.56]],
  p5: [["Task",0],["A",0.3],["and",0.54],["Task",0.74],["B",0.92],["get",1.16],["in",1.42],["straight",1.58],["away.",1.76],["Task",2.78],["C",2.92],["and",3.28],["Task",3.52],["D",3.8],["wait,",4.08],["asleep,",4.62],["at",5.36],["the",5.5],["gate",5.64],["until",5.88],["the",6.54],["first",6.7],["two",6.92],["give",7.16],["their",7.38],["tokens",7.56],["back",7.88],["and",8.2],["then",8.48],["they",8.62],["get",8.76],["in.",8.92]],
  p6: [["UxM4",0.4],["get",0.88],["count",1.1],["tells",1.48],["you",1.94],["how",2.1],["many",2.24],["tokens",2.44],["are",2.82],["in",2.96],["the",3.06],["box",3.2],["right",3.4],["now.",3.6],["After",4.54],["task",4.58],["A",4.9],["got",5.2],["in",5.38],["there",5.54],["was",5.7],["one",5.82],["left",6.08],["and",6.44],["after",6.98],["task",7.22],["B",7.58],["got",7.88],["in",8.12],["there",8.38],["were",8.62],["none.",8.74]],
  x1: [["Now",0],["for",0.24],["the",0.42],["mistake",0.52],["people",0.94],["make",1.26],["with",1.58],["semaphores,",1.78],["using",2.88],["one",3.18],["as",3.46],["a",3.62],["lock.",3.8]],
  x2: [["Here",0],["are",0.36],["the",0.56],["three",0.66],["tasks",0.96],["from",1.46],["the",1.74],["priority",1.94],["invasion",2.3],["video",2.66],["run",3.16],["on",3.7],["this",3.88],["board",4.02],["twice,",4.24],["once",5.22],["with",5.38],["the",5.56],["mutex",5.68],["and",6.1],["once",6.58],["with",6.92],["a",7.1],["binary",7.3],["semaphore",7.62],["as",8.2],["the",8.46],["lock.",8.66],["Because",9.62],["a",9.78],["binary",9.96],["semaphore",10.26],["starts",10.78],["empty",11.18],["it",11.62],["has",12.18],["to",12.34],["be",12.5],["given",12.66],["once",12.84],["first.",13.26]],
  x2b: [["With",0],["the",0.32],["mutex,",0.46],["the",1.38],["low",1.48],["task",1.64],["is",2],["raised",2.2],["to",2.54],["priority",2.74],["3",3.1],["while",3.56],["the",4.04],["high",4.24],["task",4.42],["waits,",4.8],["so",5.7],["the",5.78],["medium",5.96],["task",6.26],["cannot",6.76],["get",7.2],["in",7.44],["between",7.6],["and",7.9],["the",8.54],["high",8.72],["task",8.9],["gets",9.34],["the",9.7],["lock",9.88],["after",10.1],["23",10.56],["milliseconds.",11.06]],
  x3: [["With",0],["the",0.3],["binary",0.5],["semaphore,",0.82],["nobody",1.84],["raises",2.08],["the",2.56],["low",2.82],["task.",2.96],["The",3.92],["medium",4.08],["task",4.36],["runs",4.82],["its",5.16],["whole",5.36],["second",5.6],["and",6.04],["the",6.52],["high",6.64],["task",6.82],["waits",7.22],["a",7.46],["thousand",7.68],["and",7.94],["four",8.24],["milliseconds.",8.34],["A",9.6],["semaphore",9.76],["doesn't",10.26],["lend",10.68],["its",10.9],["priority.",11.14]],
  x4: [["And",0],["if",0.2],["you",0.32],["forget",0.44],["that",0.72],["first",0.92],["give,",1.16],["the",1.96],["box",2.06],["stays",2.28],["empty",2.62],["and",2.98],["nobody",3.48],["ever",3.86],["gets",4.16],["in.",4.44],["Here",5.5],["the",5.74],["low",6.1],["task",6.26],["waited",6.66],["three",6.96],["seconds",7.26],["for",7.62],["a",7.8],["token",7.98],["that",8.2],["never",8.4],["came",8.58],["and",8.96],["then",9.6],["gave",9.74],["up.",9.96]],
  x5: [["So,",0],["to",0.68],["guard",0.76],["something",0.94],["the",1.3],["tasks",1.5],["share,",1.88],["use",2.72],["a",2.84],["mutex,",2.98],["use",3.96],["a",4.06],["semaphore",4.26],["to",4.64],["signal,",4.82],["or",5.52],["to",5.62],["count.",5.76]],
  z1: [["A",0],["semaphore",0.36],["is",0.8],["a",1],["box",1.16],["of",1.32],["tokens.",1.58],["Giving",2.62],["puts",2.78],["a",3.12],["token",3.34],["in",3.58],["and",3.86],["taking",4.34],["gets",4.68],["one",4.96],["out",5.16],["or",5.46],["waits",5.88],["while",6.16],["the",6.4],["box",6.56],["is",6.74],["empty.",6.92],["A",8.08],["binary",8.28],["semaphore",8.6],["holds",9.24],["one",9.56],["token",9.84],["so",10.28],["it's",10.84],["a",11.12],["signal.",11.28],["Counting",12.24],["semaphores",12.6],["hold",13.14],["many",13.44],["so",13.86],["they",14.5],["can",14.64],["count",14.82],["or",15.16],["share",15.52],["a",15.8],["few",16],["slots.",16.14],["That's",17.2],["a",17.42],["semaphore.",17.52]],
  z2: [["Next",0],["up,",0.3],["task",1.02],["notifications.",1.18]],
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
  sets: w('f1', 'sets'),
  checks: w('f2', 'ticks'), // Whisper hears the cloned voice's "checks" as "ticks": listen to it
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
  waits: w('t3', 'weights'), // Whisper's spelling of "waits"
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
  zero: w('n5', '0'), // Whisper writes "zero" as "0"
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
