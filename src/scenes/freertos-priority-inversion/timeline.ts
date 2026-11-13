/**
 * FreeRTOS priority inversion — the timeline. Single source of truth for picture AND sound.
 * PURE ESP-IDF, only what earlier videos taught: xTaskCreatePinnedToCore (two cores),
 * priorities + uxTaskPriorityGet (scheduler), esp_timer_get_time busy work (scheduler),
 * xSemaphoreCreateMutex / Take / Give (mutexes), vTaskDelay(pdMS_TO_TICKS()), and the Basic
 * GPIO output calls (gpio_reset_pin, gpio_set_direction, gpio_set_level) for the warning LED.
 *
 *   want (a warning LED must come on fast: a high task shares a buffer with a low one behind a
 *   lock; the LED should wait 50 ms at most) → kitchen (the same problem with a chef, a pan and
 *   three orders; then each part mapped onto the program, which is where the medium task comes
 *   in) → flag (try 1, a home-made lock, flashed and watched in real time: the LED is 1019 ms
 *   late; then the run slowed down → PRIORITY INVERSION) → mutex (try 2, real time: 30 ms; the
 *   kitchen's VIP sticker, then the same on the lanes, low's badge 1 → 3 → 1 → PRIORITY
 *   INHERITANCE; the rule: the longest wait is the locked part) → code (the whole program) →
 *   inherit (uxTaskPriorityGet shows the borrowed priority; only a mutex lends) → trap (sleeping
 *   while holding it: 470 ms; short locked parts: 3 ms) → payoff
 *
 * Every log line is REAL output: the program in ./lab, built with ESP-IDF v6.0.2 and run in
 * QEMU (./lab/logs). The charts are drawn from the same program's own microsecond times
 * (./lab/logs/trace-*.log). Times are SCENE-RELATIVE. `node scripts/vo-plan.ts
 * freertos-priority-inversion` voices every line and writes VO_AT / VO_WORDS / SCENE_DUR
 * below; cues are `w(line, word)`. Import-free (type-only imports are erased). Every claim is
 * sourced in ./FACTS.md.
 */
import type { Caption } from '../../components/pwm';

export const FPS = 30;
export const SECTION = '2-freertos';
export const VOICE = 'en-US-AndrewMultilingualNeural';

// ── generated: VO plan (node scripts/vo-plan.ts freertos-priority-inversion) — do not edit by hand ──
export const VO_AT: Record<string, number> = {"w1":0.5,"w2":7.2,"w3":14.6,"c1":1,"c2":7.36,"c3":13.74,"c4":21.34,"c5":28.42,"c6":36.84,"c7":42.78,"c8":48.18,"c9":53.24,"f1":1,"f2":14.08,"f3":18.48,"f4":26.2,"f5":31.26,"f6":37.48,"f7":43.7,"f8":50.76,"m1":1,"m2":9.62,"m3":15.04,"m4":27.68,"m5":38.2,"m6":47.8,"m7":54.52,"m8":61.74,"m9":69.64,"k1":1,"k2":10.18,"k3":19.68,"k4":22.96,"k5":30,"h1":1,"h3":14.36,"x1":1,"x2":4.6,"x3":14.48,"x4":26,"x5":34.72,"x6":42.64,"z1":0.6,"z2":15.2};
export const SCENE_DUR: Record<string, number> = {"want":24,"kitchen":61.62,"flag":60.92,"mutex":85.16,"code":38,"inherit":27.42,"trap":51.74,"payoff":22.12};
export const VO_WORDS: Record<string, [string, number][]> = {
  w1: [["Let's",0],["say",0.3],["you",0.42],["want",0.52],["a",0.64],["warning",0.76],["LED",1.06],["that",1.5],["comes",1.88],["on",2.04],["the",2.18],["moment",2.24],["it's",2.44],["needed,",2.64],["so",3.34],["you",3.52],["give",3.62],["its",3.74],["task",3.88],["a",4.2],["high",4.56],["priority.",4.76],["3.",5.84]],
  w2: [["Before",0],["it",0.38],["switches",0.5],["the",0.8],["LED",0.98],["on,",1.28],["the",2.12],["high",2.2],["task",2.38],["reads",2.8],["a",3.08],["buffer",3.3],["that",3.5],["it",3.7],["shares",3.82],["with",4.1],["a",4.32],["low",4.42],["task,",4.62],["so",5.46],["the",5.72],["two",5.84],["of",6.04],["them",6.16],["use",6.28],["a",6.46],["lock.",6.58]],
  w3: [["The",0],["low",0.24],["task",0.42],["only",0.88],["holds",1.24],["the",1.56],["lock",1.7],["for",1.92],["50",2.12],["milliseconds,",2.5],["so",3.54],["the",3.8],["LED",3.94],["should",4.32],["never",5.06],["have",5.38],["to",5.6],["wait",5.72],["longer",5.88],["than",6.16],["that.",6.36],["Let's",7.12],["see",7.32],["if",7.48],["that's",7.66],["true.",7.92]],
  c1: [["Here",0],["is",0.26],["the",0.38],["same",0.52],["problem",0.78],["in",1.08],["a",1.28],["kitchen",1.36],["with",1.62],["one",2.14],["chef",2.48],["who",2.86],["always",3.58],["cooks",4.08],["the",4.4],["most",4.62],["urgent",4.82],["order",5.2],["first.",5.38]],
  c2: [["The",0],["staff",0.22],["meal",0.5],["at",0.84],["priority",1.06],["one",1.4],["is",1.82],["in",2.36],["the",2.46],["kitchen's",2.58],["only",3.04],["big",3.36],["pan",3.68],["and",4.12],["the",4.66],["chef",4.76],["is",4.98],["cooking",5.22],["it.",5.44]],
  c3: [["then",0],["a",0.22],["big",0.36],["order",0.58],["comes",0.88],["in",1.14],["at",1.4],["priority",1.56],["2.",1.92],["It",2.8],["doesn't",2.96],["need",3.16],["the",3.28],["big",3.4],["pan,",3.54],["but",4.26],["it",4.36],["is",4.46],["more",4.56],["urgent,",4.8],["so",5.52],["the",5.72],["chef",5.86],["switches",6.06],["to",6.44],["it.",6.84]],
  c4: [["Now,",0],["a",0.5],["VIP",0.56],["order",0.96],["comes",1.32],["in",1.6],["at",1.98],["priority",2.4],["3.",2.66],["It",3.56],["needs",3.74],["the",3.92],["pan,",4.12],["but",4.82],["the",4.92],["staff",5.04],["meal",5.36],["is",5.66],["still",5.9],["in",6.14],["it.",6.32]],
  c5: [["And",0],["the",0.22],["staff",0.34],["meal",0.64],["can't",1.04],["be",1.72],["finished",1.8],["while",2.18],["the",2.44],["chef",2.6],["is",2.82],["busy.",3.04],["So",4.02],["the",4.16],["VIP",4.28],["order",4.62],["waits",4.96],["for",5.24],["the",5.44],["whole",5.52],["big",5.72],["order,",5.98],["which",6.54],["never",6.7],["needed",6.98],["the",7.18],["pan",7.34],["at",7.52],["all.",7.62]],
  c6: [["Only",0],["then",0.3],["does",0.5],["the",0.62],["chef",0.8],["finish",1.06],["the",1.38],["staff",1.6],["meal,",1.9],["and",2.74],["the",2.94],["VIP",3.06],["order",3.42],["finally",3.88],["gets",4.3],["the",4.58],["pan.",4.74]],
  c7: [["in",0],["a",0.2],["program.",0.3],["The",1.22],["chef",1.42],["is",1.74],["the",2.24],["CPU",2.38],["and",2.8],["the",3.56],["big",3.66],["pan",3.86],["is",4.18],["the",4.5],["lock.",4.64]],
  c8: [["The",0],["staff",0.22],["meal",0.5],["is",0.84],["the",1.28],["low",1.44],["task",1.7],["and",2.24],["the",2.66],["VIP",2.76],["order",3.08],["is",3.46],["the",3.84],["high",3.96],["task.",4.12]],
  c9: [["The",0],["big",0.22],["order",0.38],["is",0.6],["a",0.92],["third",1.14],["task,",1.46],["the",2.42],["medium",2.5],["task,",2.82],["which",3.68],["does",3.86],["a",4.02],["whole",4.16],["second",4.38],["of",4.74],["calculation",4.9],["and",5.38],["never",5.86],["touches",6.12],["the",6.4],["buffer.",6.58]],
  f1: [["To",0],["see",0.22],["what",0.36],["a",0.48],["mutex",0.6],["quietly",1.14],["does",1.7],["for",2.1],["you,",2.36],["let's",3.06],["first",3.24],["build",3.4],["a",3.72],["lock",3.9],["without",4.14],["one,",4.46],["using",5.08],["a",5.46],["flag.",5.64],["A",6.52],["task",6.54],["waits",6.84],["while",7.14],["busy",7.42],["is",7.8],["true,",8.04],["then",8.92],["sets",9.1],["it,",9.4],["uses",10.12],["the",10.42],["buffer,",10.64],["and",11.56],["clears",11.66],["it",11.88],["again.",12.08]],
  f2: [["Let's",0],["flash",0.32],["it",0.52],["and",0.74],["watch",1.12],["the",1.38],["LED.",1.56]],
  f3: [["The",0],["LED",0.24],["came",0.54],["on",1.04],["a",1.22],["whole",1.32],["second",1.56],["late.",1.88],["The",2.72],["high",2.82],["task",3],["waited",3.42],["1",3.74],[",019",4.2],["milliseconds,",5.14],["not",6.2],["50.",6.36]],
  f4: [["Here",0],["is",0.26],["that",0.38],["run",0.54],["again,",0.74],["slowed",1.42],["right",1.64],["down.",1.86],["First,",2.8],["the",3.12],["low",3.22],["task",3.44],["takes",3.92],["the",4.14],["lock.",4.32]],
  f5: [["Then",0],["the",0.4],["medium",0.66],["task",1],["wakes",1.56],["up",1.82],["and",2.14],["takes",2.48],["over",2.74],["the",2.98],["CPU",3.14],["because",3.56],["its",4.42],["priority",4.62],["is",5.02],["higher.",5.38]],
  f6: [["Next,",0],["the",0.84],["high",0.94],["task",1.12],["wakes",1.4],["up",1.6],["and",1.88],["needs",2.14],["the",2.36],["buffer,",2.54],["but",3.14],["the",3.34],["flag",3.5],["says",3.76],["busy,",4.06],["so",4.72],["it",5.1],["has",5.22],["to",5.34],["wait.",5.5]],
  f7: [["and",0],["the",0.24],["low",0.34],["task",0.58],["can't",1.08],["clear",1.62],["the",1.82],["flag",2],["until",2.4],["the",2.88],["medium",3.02],["task",3.28],["has",3.78],["finished",3.96],["its",4.32],["whole",4.56],["second",4.84],["of",5.18],["work.",5.38]],
  f8: [["The",0],["priorities",0.22],["have",0.64],["been",0.88],["turned",1],["upside",1.18],["down.",1.5],["The",2.46],["most",2.5],["important",2.68],["task",3.12],["is",3.56],["stuck",4.08],["behind",4.38],["a",4.8],["less",5],["important",5.24],["one.",5.64],["This",6.38],["is",6.52],["called",6.66],["priority",6.9],["inversion.",7.46]],
  m1: [["Now",0],["let's",0.3],["swap",0.54],["the",0.72],["flag",0.9],["for",1.18],["the",1.4],["mutex",1.5],["from",1.94],["the",2.1],["last",2.2],["video.",2.44],["X",3.42],["semaphore,",3.5],["take",4.34],["to",4.56],["get",4.7],["it.",4.84],["And",5.48],["X",5.64],["semaphore,",6.06],["give",6.98],["the",7.16],["hand",7.28],["it",7.44],["back.",7.54]],
  m2: [["Let's",0],["flash",0.3],["this",0.52],["version",0.72],["and",1.06],["watch",1.64],["the",1.9],["LED",2.1],["again.",2.38]],
  m3: [["This",0],["time,",0.26],["the",1],["LED",1.18],["came",1.46],["on",1.88],["after",2.18],["30",2.48],["milliseconds,",2.84],["and",3.92],["look",4.16],["at",4.28],["what",4.36],["the",4.46],["low",4.58],["task",4.82],["printed.",5.16],["Just",5.98],["before",6.12],["it",6.4],["gave",6.52],["the",6.68],["mutex",6.84],["back,",7.2],["it",7.9],["printed",8.02],["its",8.24],["own",8.54],["priority,",8.8],["and",9.92],["it",10.08],["was",10.16],["3,",10.28],["not",11.12],["1.",11.36]],
  m4: [["In",0],["the",0.22],["kitchen,",0.32],["the",1.04],["fix",1.1],["would",1.3],["be",1.5],["a",1.62],["VIP",1.76],["sticker.",2.16],["While",3.4],["the",3.54],["VIP",3.68],["order",4.04],["waits",4.32],["for",4.56],["the",4.7],["pan,",4.8],["the",5.58],["staff",5.64],["meal",5.9],["counts",6.14],["as",6.58],["VIP",7.06],["too,",7.5],["so",8.42],["the",8.62],["chef",8.72],["goes",8.9],["back",9.14],["to",9.4],["it.",9.58]],
  m5: [["A",0],["mutex",0.24],["does",0.58],["exactly",0.8],["that.",1.2],["While",2.12],["the",2.2],["high",2.34],["task",2.54],["waits",2.86],["for",3.12],["the",3.46],["mutex,",3.56],["FreerDiz",4.76],["lets",5.18],["the",5.48],["low",5.68],["task",5.96],["run",6.38],["at",6.7],["the",7.08],["high",7.2],["task",7.44],["priority.",7.78],["3",8.82]],
  m6: [["The",0],["medium",0.22],["task",0.54],["can",1],["no",1.2],["longer",1.38],["interrupt",1.68],["it,",2.04],["so",2.6],["the",2.84],["low",2.98],["task",3.2],["finishes",3.6],["its",3.98],["work",4.16],["and",4.5],["gives",5],["the",5.18],["mutex",5.34],["back.",5.86]],
  m7: [["As",0],["soon",0.24],["as",0.4],["it",0.52],["does,",0.64],["the",1.34],["low",1.52],["task",1.7],["drops",2.1],["back",2.44],["to",2.92],["priority",3.18],["1,",3.44],["and",4.2],["the",4.46],["high",4.56],["task",4.76],["gets",5.2],["the",5.4],["mutex.",5.56]],
  m8: [["This",0],["is",0.24],["called",0.38],["priority",0.62],["inheritance.",1.14],["The",2.32],["task",2.34],["holding",2.64],["the",2.98],["mutex",3.12],["inherits",3.74],["the",4.62],["priority",4.8],["of",5.2],["the",5.44],["task",5.54],["that",5.96],["is",6.14],["waiting",6.22],["for",6.52],["it.",6.84]],
  m9: [["There's",0],["a",0.26],["catch",0.34],["though,",0.6],["the",1.34],["high",1.5],["task",1.68],["still",2.16],["has",2.6],["to",2.82],["wait",3.04],["until",3.3],["the",3.72],["low",3.86],["task",4.08],["gives",4.62],["the",4.94],["mutex",5.1],["back.",5.5],["But",6.42],["now,",6.5],["the",6.94],["longest",7.14],["it",7.46],["can",7.68],["wait",7.82],["is",8.06],["the",8.4],["locked",8.58],["part,",8.88],["50",9.7],["milliseconds,",9.9],["however",10.96],["busy",11.24],["the",11.62],["medium",11.86],["task",12.16],["is.",12.58]],
  k1: [["Here's",0],["the",0.32],["whole",0.44],["program.",0.6],["Each",1.46],["task",1.62],["gets",1.96],["its",2.16],["priority",2.32],["when",2.74],["it's",3.08],["created.",3.22],["The",4.14],["low",4.2],["task",4.38],["gets",4.78],["1,",4.98],["the",5.86],["medium",5.94],["task",6.28],["2,",6.66],["and",7.4],["the",7.56],["high",7.66],["task",7.86],["3.",8.24]],
  k2: [["The",0],["low",0.26],["task",0.46],["and",0.9],["the",1.52],["high",1.6],["task",1.84],["both",2.42],["take",3.06],["the",3.36],["mutex",3.54],["before",3.96],["they",4.34],["use",4.5],["the",4.68],["buffer.",4.82],["As",5.68],["soon",5.76],["as",5.9],["the",6],["high",6.08],["task",6.3],["has",6.64],["it,",6.9],["it",7.38],["switches",7.6],["the",7.96],["LED",8.22],["on.",8.48]],
  k3: [["The",0],["medium",0.24],["task",0.54],["never",1.16],["touches",1.62],["the",2.06],["mutex.",2.24]],
  k4: [["In",0],["App",0.26],["Main,",0.42],["we",1.06],["set",1.24],["up",1.4],["the",1.52],["LED",1.62],["pin,",1.96],["create",2.78],["the",3],["mutex,",3.16],["and",4.1],["then",4.22],["pin",4.34],["all",4.6],["three",5.04],["tasks",5.38],["to",5.74],["core",6.02],["zero.",6.2]],
  k5: [["Notice",0],["that",0.3],["there",0.54],["is",0.66],["no",0.78],["extra",1.06],["call",1.42],["for",1.76],["priority",2.28],["inheritance.",2.76],["You",3.88],["get",4.04],["it",4.14],["automatically",4.26],["just",4.84],["by",5.42],["using",5.58],["a",5.84],["mutex.",5.96]],
  h1: [["One",0],["line",0.42],["in",0.74],["the",0.96],["low",1.06],["task",1.26],["lets",1.82],["you",2.36],["watch",2.5],["it",2.66],["happen.",2.8],["UX",3.64],["task",3.82],["priority",4.22],["get",4.74],["from",5.16],["the",5.56],["scheduler",5.68],["video.",6.02],["Called",7.04],["with",7.12],["null,",7.32],["it",8.1],["returns",8.18],["the",8.54],["priority",8.76],["of",9.14],["the",9.42],["task",9.54],["that",9.94],["calls",10.14],["it",10.42],["right",10.72],["now.",11.26]],
  h3: [["Only",0],["a",0.34],["mutex",0.54],["lends",1.06],["priorities",1.34],["like",1.82],["this.",2.2],["A",3.16],["flag",3.2],["can't,",3.52],["and",4.28],["neither",4.5],["can",4.7],["the",4.96],["semaphores",5.1],["in",5.64],["the",5.82],["next",5.9],["video.",6.08],["So",7],["whenever",7.14],["tasks",7.4],["with",7.88],["different",8.18],["priorities",8.44],["share",8.94],["something,",9.26],["use",10.18],["a",10.36],["mutex.",10.5]],
  x1: [["Now",0],["for",0.3],["the",0.48],["mistake",0.58],["that",0.94],["inheritance",1.22],["cannot",1.8],["fix.",2.56]],
  x2: [["Say",0],["the",0.3],["low",0.46],["task",0.68],["waits",1.04],["for",1.38],["something",1.62],["while",1.94],["it",2.16],["holds",2.3],["a",2.48],["mutex.",2.68],["Here,",3.98],["it",4.36],["calls",4.44],["VTaskDelay",4.72],["for",6.12],["500",6.42],["milliseconds",7.04],["inside",7.54],["the",8.52],["lock",8.78],["part.",9]],
  x3: [["The",0],["low",0.24],["task",0.46],["still",0.9],["gets",1.26],["priority",1.5],["3,",1.88],["but",2.8],["a",3.02],["sleeping",3.18],["task",3.42],["doesn't",3.96],["use",4.46],["the",4.7],["CPU,",4.92],["so",5.86],["the",6.08],["boost",6.26],["doesn't",6.62],["help,",7.08],["and",7.88],["the",7.96],["LED",8],["came",8.26],["on",8.66],["470",8.84],["milliseconds",9.7],["late.",10.24]],
  x4: [["So",0],["keep",0.28],["the",0.44],["lock",0.6],["part",0.82],["short.",1.04],["Do",1.92],["any",1.96],["waiting",2.3],["and",2.68],["any",3.36],["slow",3.74],["work",4.14],["you",4.42],["can",4.58],["before",4.94],["you",5.46],["take",5.64],["the",5.84],["mutex",6.06],["or",6.64],["after",7.04],["you",7.2],["give",7.32],["it",7.42],["back.",7.54]],
  x5: [["Here,",0],["the",0.64],["low",0.76],["task",0.96],["does",1.3],["the",1.58],["same",1.8],["50",2.02],["milliseconds",2.66],["of",3.14],["work,",3.46],["but",4.02],["it",4.26],["takes",4.36],["the",4.52],["mutex",4.72],["for",5.14],["only",5.38],["five",5.68],["milliseconds",6.2],["at",6.76],["a",7],["time.",7.14]],
  x6: [["The",0],["high",0.24],["task",0.4],["arrives",0.72],["in",1.1],["the",1.36],["middle",1.48],["of",1.64],["one",1.96],["of",2.1],["those",2.2],["short",2.32],["turns,",2.58],["and",3.48],["this",3.62],["time",3.8],["the",4.02],["LED",4.18],["waits",4.48],["just",5],["three",5.44],["milliseconds.",6.02]],
  z1: [["When",0],["a",0.22],["high",0.36],["-priority",0.54],["task",0.86],["waits",1.32],["for",1.62],["a",1.92],["low",2.06],["-priority",2.26],["task",2.68],["and",3.18],["a",3.86],["medium",4.14],["task",4.42],["gets",4.98],["in",5.22],["between,",5.36],["that's",6.44],["priority",6.6],["inversion.",7.02],["A",8.06],["mutex",8.1],["fixes",8.5],["it",8.96],["by",9.2],["lending",9.36],["the",9.64],["waiting",9.9],["task's",10.18],["priority",10.76],["to",11.08],["the",11.64],["holder,",11.74],["and",12.5],["that's",12.68],["priority",12.96],["inheritance.",13.42]],
  z2: [["Next",0],["up,",0.28],["semaphores.",1.02]],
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

export const TAIL: Record<string, number> = { want: 1.2, kitchen: 1.6, flag: 2.2, mutex: 2.4, code: 1.6, inherit: 2.0, trap: 2.6, payoff: 5.5 };
const dur = (id: string, fallback: number) => SCENE_DUR[id] ?? fallback;
export const SCENES = [
  { id: 'want', dur: dur('want', 24) },
  { id: 'kitchen', dur: dur('kitchen', 70) },
  { id: 'flag', dur: dur('flag', 62) },
  { id: 'mutex', dur: dur('mutex', 88) },
  { id: 'code', dur: dur('code', 38) },
  { id: 'inherit', dur: dur('inherit', 28) },
  { id: 'trap', dur: dur('trap', 52) },
  { id: 'payoff', dur: dur('payoff', 22) },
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
export const INVERSION_FRAMES = Math.round(SECONDS * FPS);

// ── the tasks ──────────────────────────────────────────────────────────────

export type Lane = 'high' | 'medium' | 'low';
export const LANES: Lane[] = ['high', 'medium', 'low'];
export const PRIO: Record<Lane, number> = { high: 3, medium: 2, low: 1 };
/** high magenta, medium purple, low blue; the shared buffer amber; the lock / mutex cyan */
export const LANE_COLOR: Record<Lane, string> = { high: '#ff2bd1', medium: '#9d4edd', low: '#4d8dff' };
/** the low task's locked part: work(50) */
export const LOCKED_MS = 50;

// ── the runs (QEMU, ./lab/logs) ────────────────────────────────────────────
//
// A segment is what a lane is doing: running, waiting for the lock, running with a borrowed
// priority (boost), or asleep. Times are ms after the low task's first log line, MEASURED by
// the program itself (esp_timer_get_time, the LAB_TRACE build, ./lab/logs/trace-vN.log) and
// rounded to 1 ms. The log lines are the real ones, from the build without the trace
// (./lab/logs/vN.log); `logMs` is when each line was printed on the same clock.

export type Seg = { lane: Lane; from: number; to: number; kind: 'run' | 'wait' | 'boost' | 'sleep' };
export type Run = {
  segs: Seg[];
  /** when the low task holds the lock: [from, to] spans */
  holds: [number, number][];
  /** the high task wakes and asks for the lock at `needs`, gets it at `got` */
  needs: number;
  got: number;
  /** the wait the high task printed (its own stopwatch) */
  waited: number;
  log: string[];
  logMs: number[];
};

/** try 1, the flag (lab v1): medium runs its whole second while high waits */
export const RUN_FLAG: Run = {
  segs: [
    { lane: 'low', from: 0, to: 23, kind: 'run' },
    { lane: 'medium', from: 23, to: 1026, kind: 'run' },
    { lane: 'high', from: 42, to: 1062, kind: 'wait' },
    { lane: 'low', from: 1026, to: 1055, kind: 'run' },
    { lane: 'high', from: 1062, to: 1075, kind: 'run' },
  ],
  holds: [[0, 1055]],
  needs: 42,
  got: 1062,
  waited: 1019,
  log: [
    'I (1553) inv: low: took the lock',
    'I (1583) inv: medium: busy for 1000 ms',
    'I (1603) inv: high: needs the lock',
    'I (2583) inv: medium: done',
    'I (2613) inv: low: priority 1, giving it back',
    'I (2623) inv: high: LED on after 1019 ms',
  ],
  logMs: [0, 23, 42, 1026, 1055, 1062],
};

/** try 2, the mutex (lab v0): low runs at priority 3 while high waits */
export const RUN_MUTEX: Run = {
  segs: [
    { lane: 'low', from: 0, to: 23, kind: 'run' },
    { lane: 'medium', from: 23, to: 42, kind: 'run' },
    { lane: 'high', from: 42, to: 72, kind: 'wait' },
    { lane: 'low', from: 42, to: 72, kind: 'boost' },
    { lane: 'high', from: 72, to: 85, kind: 'run' },
    { lane: 'medium', from: 85, to: 1056, kind: 'run' },
  ],
  holds: [[0, 72]],
  needs: 42,
  got: 72,
  waited: 30,
  log: [
    'I (1573) inv: low: took the lock',
    'I (1603) inv: medium: busy for 1000 ms',
    'I (1623) inv: high: needs the lock',
    'I (1643) inv: low: priority 3, giving it back',
    'I (1653) inv: high: LED on after 30 ms',
    'I (2633) inv: medium: done',
  ],
  logMs: [0, 23, 42, 72, 72, 1056],
};

/** the trap (lab v2): low sleeps 500 ms while it holds the mutex */
export const RUN_SLEEP: Run = {
  segs: [
    { lane: 'low', from: 0, to: 493, kind: 'sleep' },
    { lane: 'medium', from: 13, to: 493, kind: 'run' },
    { lane: 'high', from: 23, to: 493, kind: 'wait' },
    { lane: 'high', from: 493, to: 506, kind: 'run' },
    { lane: 'medium', from: 506, to: 1018, kind: 'run' },
  ],
  holds: [[0, 493]],
  needs: 23,
  got: 493,
  waited: 470,
  log: [
    'I (1536) inv: low: took the lock',
    'I (1556) inv: medium: busy for 1000 ms',
    'I (1566) inv: high: needs the lock',
    'I (2036) inv: low: priority 3, giving it back',
    'I (2036) inv: high: LED on after 470 ms',
    'I (2556) inv: medium: done',
  ],
  logMs: [0, 13, 23, 493, 493, 1018],
};

/** short locked parts (lab v3): ten 5 ms turns; the high task arrives in the middle of one */
export const RUN_SHORT: Run = {
  segs: [
    { lane: 'low', from: 0, to: 23, kind: 'run' },
    { lane: 'medium', from: 23, to: 43, kind: 'run' },
    { lane: 'high', from: 43, to: 47, kind: 'wait' },
    { lane: 'low', from: 43, to: 47, kind: 'boost' },
    { lane: 'high', from: 47, to: 60, kind: 'run' },
    { lane: 'medium', from: 60, to: 1030, kind: 'run' },
    { lane: 'low', from: 1030, to: 1055, kind: 'run' },
  ],
  holds: [[0, 5], [5, 10], [10, 15], [15, 20], [20, 47], [1030, 1035], [1035, 1040], [1040, 1045], [1045, 1050], [1050, 1055]],
  needs: 43,
  got: 47,
  waited: 3,
  log: [
    'I (1543) inv: low: ten short turns',
    'I (1573) inv: medium: busy for 1000 ms',
    'I (1593) inv: high: needs the lock',
    'I (1593) inv: high: LED on after 3 ms',
    'I (2573) inv: medium: done',
    'I (2603) inv: low: done',
  ],
  logMs: [0, 23, 43, 47, 1030, 1055],
};

/** a broken time axis: 0–100 ms on `a` px, the long middle (100–1000) squeezed into `b`, 1000–1100 on the rest */
export type Axis = { a: number; b: number };
export const CHART_W = 1300;
export const AXIS: Axis = { a: 560, b: 180 };
/** the short-turns chart: the first 100 ms wider, so a 5 ms turn can be seen */
export const AXIS_WIDE: Axis = { a: 880, b: 130 };
/** chart x (px from the chart's left) for a time in ms */
export function xOf(ms: number, { a, b }: Axis = AXIS): number {
  if (ms <= 100) return (Math.max(0, ms) / 100) * a;
  if (ms <= 1000) return a + ((ms - 100) / 900) * b;
  return a + b + ((Math.min(ms, 1100) - 1000) / 100) * (CHART_W - a - b);
}
/** the playhead (ms) at scene time t, from [t, ms] keyframes (linear in between) */
export function playMs(t: number, keys: [number, number][]): number {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, m1] = keys[i];
    const [t0, m0] = keys[i - 1];
    if (t < t1) return m0 + ((t - t0) / (t1 - t0)) * (m1 - m0);
  }
  return keys[keys.length - 1][1];
}
/** a run played in real time from scene time `go`: 1 ms of the run per ms of video */
export const realMs = (t: number, go: number) => Math.max(0, Math.min(1100, (t - go) * 1000));
/** how long a real-time pass takes on screen (the run's last event + a moment) */
export const REAL_S = 1.1;

// ── voiceover ──────────────────────────────────────────────────────────────

export type VoLine = { id: string; scene: SceneId; at: number; text: string; say?: string; pause?: number };
const L = (id: string, scene: SceneId, text: string, say?: string, pause?: number): VoLine => ({ id, scene, at: at(id), text, say, pause });

export const VO: VoLine[] = [
  // 1 · want
  L('w1', 'want', "Let's say you want a warning LED that comes on the moment it's needed, so you give its task a high priority: three.", "Let's say you want a warning LED that comes on the moment it's needed, so you give its task a high priority. Three.", 0.5),
  L('w2', 'want', 'Before it switches the LED on, the high task reads a buffer that it shares with a low task, so the two of them use a lock.'),
  L('w3', 'want', "The low task only holds the lock for fifty milliseconds, so the LED should never have to wait longer than that. Let's see if that's true."),

  // 2 · kitchen (the real-world picture, then the mapping onto the program)
  L('c1', 'kitchen', 'Here is the same problem in a kitchen, with one chef, who always cooks the most urgent order first.', undefined, 1.0),
  L('c2', 'kitchen', "The staff meal, at priority one, is in the kitchen's only big pan, and the chef is cooking it."),
  L('c3', 'kitchen', "Then a big order comes in, at priority two. It doesn't need the big pan, but it is more urgent, so the chef switches to it."),
  L('c4', 'kitchen', 'Now a VIP order comes in, at priority three. It needs the pan, but the staff meal is still in it.'),
  L('c5', 'kitchen', "And the staff meal can't be finished while the chef is busy, so the VIP order waits for the whole big order, which never needed the pan at all."),
  L('c6', 'kitchen', 'Only then does the chef finish the staff meal, and the VIP order finally gets the pan.'),
  L('c7', 'kitchen', 'In the program, the chef is the CPU, and the big pan is the lock.', undefined, 1.0),
  L('c8', 'kitchen', 'The staff meal is the low task, and the VIP order is the high task.', undefined, 0.5),
  L('c9', 'kitchen', 'The big order is a third task, the medium task, which does a whole second of calculation and never touches the buffer.', undefined, 0.5),

  // 3 · flag (try 1): flash it and watch, then the run slowed down
  L('f1', 'flag', "To see what a mutex quietly does for you, let's first build the lock without one, using a flag. A task waits while busy is true, then sets it, uses the buffer, and clears it again.", undefined, 1.0),
  L('f2', 'flag', "Let's flash it, and watch the LED.", undefined, 0.8),
  L('f3', 'flag', 'The LED came on a whole second late. The high task waited one thousand and nineteen milliseconds, not fifty.', undefined, 2.6),
  L('f4', 'flag', 'Here is that run again, slowed right down. First, the low task takes the lock.', undefined, 0.9),
  L('f5', 'flag', 'Then the medium task wakes up and takes over the CPU, because its priority is higher.', undefined, 0.5),
  L('f6', 'flag', 'Next, the high task wakes up and needs the buffer, but the flag says busy, so it has to wait.', undefined, 0.5),
  L('f7', 'flag', "And the low task can't clear the flag until the medium task has finished its whole second of work.", undefined, 0.5),
  L('f8', 'flag', 'The priorities have been turned upside down: the most important task is stuck behind a less important one. This is called priority inversion.', 'The priorities have been turned upside down. The most important task is stuck behind a less important one. This is called priority inversion.', 1.4),

  // 4 · mutex (try 2): flash it and watch, then the kitchen's sticker and the lanes, in step
  L('m1', 'mutex', "Now let's swap the flag for the mutex from the last video: xSemaphoreTake to get it, and xSemaphoreGive to hand it back.", "Now let's swap the flag for the mutex from the last video. X semaphore take to get it, and X semaphore give to hand it back.", 1.0),
  L('m2', 'mutex', "Let's flash this version, and watch the LED again.", undefined, 0.8),
  L('m3', 'mutex', 'This time, the LED came on after thirty milliseconds. And look at what the low task printed. Just before it gave the mutex back, it printed its own priority, and it was three, not one.', undefined, 2.6),
  L('m4', 'mutex', 'In the kitchen, the fix would be a VIP sticker: while the VIP order waits for the pan, the staff meal counts as VIP too, so the chef goes back to it.', 'In the kitchen, the fix would be a VIP sticker. While the VIP order waits for the pan, the staff meal counts as VIP too, so the chef goes back to it.', 1.0),
  L('m5', 'mutex', "A mutex does exactly that. While the high task waits for the mutex, FreeRTOS lets the low task run at the high task's priority: three.", "A mutex does exactly that. While the high task waits for the mutex, FreeRTOS lets the low task run at the high task's priority. Three.", 0.8),
  L('m6', 'mutex', 'The medium task can no longer interrupt it, so the low task finishes its work and gives the mutex back.', undefined, 0.5),
  L('m7', 'mutex', 'As soon as it does, the low task drops back to priority one, and the high task gets the mutex.', undefined, 0.5),
  L('m8', 'mutex', 'This is called priority inheritance: the task holding the mutex inherits the priority of the task that is waiting for it.', undefined, 1.2),
  L('m9', 'mutex', "There's a catch, though: the high task still has to wait until the low task gives the mutex back. But now, the longest it can wait is the locked part, fifty milliseconds, however busy the medium task is.", "There's a catch, though. The high task still has to wait until the low task gives the mutex back. But now, the longest it can wait is the locked part, fifty milliseconds, however busy the medium task is.", 0.9),

  // 5 · code
  L('k1', 'code', "Here's the whole program. Each task gets its priority when it's created: the low task gets one, the medium task two, and the high task three.", undefined, 1.0),
  L('k2', 'code', 'The low task and the high task both take the mutex before they use the buffer. As soon as the high task has it, it switches the LED on.'),
  L('k3', 'code', 'The medium task never touches the mutex.'),
  L('k4', 'code', 'In app_main, we set up the LED pin, create the mutex, and then pin all three tasks to core zero.', 'In app main, we set up the LED pin, create the mutex, and then pin all three tasks to core zero.'),
  L('k5', 'code', 'Notice that there is no extra call for priority inheritance. You get it automatically, just by using a mutex.', undefined, 0.6),

  // 6 · inherit: the one line that shows it, and who lends priorities
  L('h1', 'inherit', 'One line in the low task lets you watch it happen: uxTaskPriorityGet, from the scheduler video. Called with NULL, it returns the priority of the task that calls it, right now.', 'One line in the low task lets you watch it happen. U X task priority get, from the scheduler video. Called with null, it returns the priority of the task that calls it, right now.', 1.0),
  L('h3', 'inherit', "Only a mutex lends priorities like this. A flag can't, and neither can the semaphores in the next video. So whenever tasks with different priorities share something, use a mutex.", undefined, 1.8),

  // 7 · trap
  L('x1', 'trap', 'Now for the mistake that inheritance cannot fix.', undefined, 1.0),
  L('x2', 'trap', 'Say the low task waits for something while it holds the mutex. Here, it calls vTaskDelay for five hundred milliseconds, inside the locked part.', 'Say the low task waits for something while it holds the mutex. Here, it calls V task delay for five hundred milliseconds, inside the locked part.'),
  L('x3', 'trap', "The low task still gets priority three, but a sleeping task doesn't use the CPU, so the boost doesn't help, and the LED came on four hundred and seventy milliseconds late."),
  L('x4', 'trap', 'So keep the locked part short. Do any waiting, and any slow work you can, before you take the mutex or after you give it back.', undefined, 0.9),
  L('x5', 'trap', 'Here, the low task does the same fifty milliseconds of work, but it takes the mutex for only five milliseconds at a time.', undefined, 0.9),
  L('x6', 'trap', 'The high task arrives in the middle of one of those short turns, and this time the LED waits just three milliseconds.', undefined, 0.6),

  // 8 · payoff
  L('z1', 'payoff', "When a high-priority task waits for a low-priority task, and a medium task gets in between, that's priority inversion. A mutex fixes it by lending the waiting task's priority to the holder, and that's priority inheritance.", undefined, 0.6),
  L('z2', 'payoff', 'Next up: semaphores.', undefined, 0.8),
];

// ── cues (scene-relative) ──────────────────────────────────────────────────

export const WANT = {
  led: w('w1', 'LED'),
  moment: w('w1', 'moment'),
  task: w('w1', 'task'),
  three: w('w1', '3'),
  switches: w('w2', 'switches'),
  reads: w('w2', 'reads'),
  low: w('w2', 'shares'),
  lock: w('w2', 'lock'),
  only: w('w2', 'lock', 0, 0.5),
  fifty: w('w3', 'holds'),
  never: w('w3', 'never'),
  true: w('w3', 'true', 0, -0.6),
  captions: [
    { at: at('w1'), text: 'a warning LED that must come on fast → its task gets a high priority: 3' },
    { at: at('w2'), text: 'the high task reads a buffer it shares with a low task (1) → a lock' },
    { at: at('w3'), text: 'the low task holds the lock for 50 ms → the LED should wait 50 ms at most' },
  ] as Caption[],
};

export const KITCHEN = {
  chef: w('c1', 'chef'),
  staff: w('c2', 'staff'),
  pan: w('c2', 'pan'),
  big: w('c3', 'big'),
  switches: w('c3', 'switches'),
  vip: w('c4', 'VIP'),
  wait: w('c4', 'still'),
  busy: w('c5', 'busy'),
  whole: w('c5', 'whole'),
  never: w('c5', 'never'),
  finish: w('c6', 'finish'),
  gets: w('c6', 'gets'),
  program: at('c7'),
  cpu: w('c7', 'CPU'),
  lock: w('c7', 'lock'),
  mapLow: w('c8', 'staff'),
  mapHigh: w('c8', 'VIP'),
  mapMed: w('c9', 'big'),
  second: w('c9', 'whole'),
  captions: [
    { at: at('c1'), text: 'one chef · always cooks the most urgent order first' },
    { at: at('c2'), text: 'staff meal (1): in the only big pan, cooking' },
    { at: at('c3'), text: 'big order (2): no pan needed · more urgent → the chef switches' },
    { at: at('c4'), text: 'VIP order (3): needs the pan · the staff meal is still in it → waits' },
    { at: at('c5'), text: 'staff meal stuck → the VIP waits for the whole big order' },
    { at: at('c6'), text: 'then the staff meal is finished, and the VIP gets the pan' },
    { at: at('c7'), text: 'the chef = the CPU · the big pan = the lock' },
    { at: at('c8'), text: 'staff meal = the low task (1) · VIP order = the high task (3)' },
    { at: at('c9'), text: 'big order = the medium task (2): 1 s of work, never touches the buffer' },
  ] as Caption[],
};

export const FLAG = {
  code: at('f1'),
  waits: w('f1', 'waits'),
  sets: w('f1', 'sets'),
  uses: w('f1', 'uses'),
  clears: w('f1', 'clears'),
  flash: w('f2', 'flash'),
  /** the real-time pass starts here */
  go: end('f2') + 0.3,
  late: w('f3', 'late'),
  number: w('f3', 'milliseconds', 0, -1.0),
  replay: at('f4'),
  lowTakes: w('f4', 'takes'),
  mediumWakes: w('f5', 'wakes'),
  takesOver: w('f5', 'takes'),
  highWakes: w('f6', 'wakes'),
  busy: w('f6', 'busy'),
  cant: w('f7', 'clear'),
  whole: w('f7', 'whole'),
  done: end('f7'),
  upside: w('f8', 'upside'),
  cares: w('f8', 'stuck'),
  name: w('f8', 'inversion', 0, -0.5),
  captions: [
    { at: at('f1'), text: 'try 1 · a flag: wait while busy, set it, use the buffer, clear it' },
    { at: at('f2'), text: 'flash it, and watch the LED (real time)' },
    { at: at('f3'), text: 'the LED came on 1019 ms late, not 50' },
    { at: at('f4'), text: 'slowed down · the low task takes the lock' },
    { at: at('f5'), text: 'the medium task (2) wakes → takes the CPU from the low task (1)' },
    { at: at('f6'), text: 'the high task (3) needs the buffer → the flag says busy → it waits' },
    { at: at('f7'), text: "the low task can't run to clear the flag → the medium task runs its whole second" },
    { at: at('f8'), text: 'the high task stuck behind a lower priority = priority inversion' },
  ] as Caption[],
};
/** the flag run slowed down: [scene t, ms] */
export const FLAG_PLAY: [number, number][] = [
  [FLAG.lowTakes, 0],
  [FLAG.lowTakes + 1.0, 23],
  [FLAG.mediumWakes, 23],
  [FLAG.takesOver + 1.2, 42],
  [FLAG.highWakes, 42],
  [FLAG.busy + 0.6, 60],
  [FLAG.cant, 60],
  [FLAG.whole - 0.4, 90],
  [FLAG.done - 0.2, 1026],
  [FLAG.done + 0.9, 1085],
];

export const MUTEX = {
  code: at('m1'),
  take: w('m1', 'X'),
  give: w('m1', 'X', 1),
  flash: w('m2', 'flash'),
  go: end('m2') + 0.3,
  result: w('m3', 'milliseconds', 0, -0.4),
  clue: w('m3', '3'),
  kitchen: at('m4'),
  sticker: w('m4', 'sticker'),
  back: w('m4', 'back', 0, -0.5),
  replay: at('m5'),
  lends: w('m5', 'lets'),
  three: w('m5', '3'),
  cant: w('m6', 'interrupt'),
  gives: w('m6', 'gives'),
  drops: w('m7', 'drops'),
  gets: w('m7', 'gets'),
  name: w('m8', 'inheritance', 0, -0.5),
  inherits: w('m8', 'inherits'),
  catch: at('m9'),
  longest: w('m9', 'longest'),
  captions: [
    { at: at('m1'), text: 'try 2 · the mutex: xSemaphoreTake … xSemaphoreGive' },
    { at: at('m2'), text: 'flash it, and watch the LED (real time)' },
    { at: at('m3'), text: 'the LED came on after 30 ms · the low task printed priority 3, not 1' },
    { at: at('m4'), text: 'the kitchen: a VIP sticker on the staff meal while the VIP order waits' },
    { at: at('m5'), text: 'the high task waits → the low task runs at priority 3' },
    { at: at('m6'), text: "the medium task (2) can't interrupt the low task (3) → it finishes, gives the mutex back" },
    { at: at('m7'), text: 'the low task drops back to 1 · the high task gets the mutex' },
    { at: at('m8'), text: 'the holder inherits the waiting task’s priority = priority inheritance' },
    { at: at('m9'), text: 'the high task still waits for the locked part: 50 ms at most' },
  ] as Caption[],
};
/** the mutex run stepped under the kitchen: paused where the high task asks, then on the VO's words */
export const MUTEX_PLAY: [number, number][] = [
  [MUTEX.kitchen, 42],
  [MUTEX.lends, 42],
  [MUTEX.three, 52],
  [MUTEX.cant, 52],
  [MUTEX.gives, 72],
  [MUTEX.gets, 72],
  [MUTEX.gets + 0.7, 85],
  [MUTEX.name - 0.8, 85],
  [MUTEX.name + 1.2, 1060],
];

export const CODE = {
  prios: w('k1', 'priority'),
  one: w('k1', '1'),
  two: w('k1', '2'),
  three: w('k1', '3'),
  take: w('k2', 'take'),
  led: w('k2', 'switches'),
  medium: at('k3'),
  appMain: at('k4'),
  pinSetup: w('k4', 'set'),
  create: w('k4', 'create'),
  pin: w('k4', 'pin', 1),
  noExtra: w('k5', 'no', 1),
  captions: [
    { at: at('k1'), text: 'priorities at creation: low 1 · medium 2 · high 3' },
    { at: at('k2'), text: 'low and high: take the mutex … use the buffer … give · high: LED on' },
    { at: at('k3'), text: 'medium: no mutex, just work' },
    { at: at('k4'), text: 'app_main: the LED pin, the mutex, then all three tasks on core 0' },
    { at: at('k5'), text: 'no extra call: a mutex does priority inheritance by itself' },
  ] as Caption[],
};

export const INHERIT = {
  line: w('h1', 'line'),
  get: w('h1', 'UX'),
  null: w('h1', 'null'),
  /** the two real lines light as the VO says "the task that calls it, right now" */
  flag1: w('h1', 'calls', 0, 0.9),
  mutex3: w('h1', 'right', 0, 1.5),
  only: at('h3'),
  flag: w('h3', 'flag'),
  semaphores: w('h3', 'semaphores'),
  use: w('h3', 'use'),
  captions: [
    { at: at('h1'), text: 'uxTaskPriorityGet(NULL): the calling task’s priority, right now' },
    { at: w('h1', 'right', 0, 0.6), text: 'the flag → 1 · the mutex → 3 (borrowed from the high task)' },
    { at: at('h3'), text: 'only a mutex lends priorities · different priorities, one shared thing → mutex' },
  ] as Caption[],
};

export const TRAP = {
  bug: at('x2'),
  delay: w('x2', 'calls'),
  three: w('x3', 'priority'),
  sleeping: w('x3', 'sleeping'),
  waited: w('x3', 'milliseconds', 0, -0.9),
  rule: at('x4'),
  before: w('x4', 'Do'),
  loop: at('x5'),
  same: w('x5', 'same'),
  five: w('x5', 'five'),
  arrives: w('x6', 'arrives'),
  middle: w('x6', 'middle'),
  short: w('x6', 'milliseconds', 0, -0.5),
  captions: [
    { at: at('x1'), text: 'the mistake inheritance can’t fix' },
    { at: at('x2'), text: 'vTaskDelay(500 ms) inside the locked part' },
    { at: at('x3'), text: 'the low task is at 3, but asleep → the LED came on 470 ms late' },
    { at: at('x4'), text: 'keep the locked part short: wait and do slow work outside it' },
    { at: at('x5'), text: 'the same 50 ms of work, the mutex for only 5 ms at a time' },
    { at: at('x6'), text: 'the high task arrives mid-turn → the LED waits just 3 ms' },
  ] as Caption[],
};
export const SLEEP_PLAY: [number, number][] = [
  [TRAP.delay, 0],
  [TRAP.delay + 1.2, 23],
  [TRAP.three, 23],
  [TRAP.sleeping, 60],
  [TRAP.waited - 0.4, 493],
  [TRAP.waited + 1.2, 1040],
];
export const SHORT_PLAY: [number, number][] = [
  [TRAP.same, 0],
  [TRAP.five + 1.6, 23],
  [TRAP.arrives - 0.4, 23],
  [TRAP.arrives + 0.5, 43],
  [TRAP.middle + 0.9, 45],
  [TRAP.short - 0.6, 47],
  [TRAP.short, 60],
  [TRAP.short + 2.4, 1080],
];

export const PAYOFF = {
  left: at('z1'),
  right: w('z1', 'mutex', 0, -0.2),
  word: w('z1', 'inversion', 0, -0.4),
  word2: w('z1', 'inheritance', 0, -0.4),
  flagPlay: [
    [at('z1'), 0],
    [w('z1', 'waits'), 60],
    [w('z1', 'between'), 1026],
    [w('z1', 'inversion'), 1100],
  ] as [number, number][],
  mutexPlay: [
    [w('z1', 'mutex'), 0],
    [w('z1', 'lending'), 42],
    [w('z1', 'holder'), 72],
    [w('z1', 'inheritance'), 1100],
  ] as [number, number][],
  recap: [
    { at: w('z1', 'inheritance', 0, 1.0), k: 'a flag (no inheritance)', v: 'the high task waits behind the medium one: 1019 ms' },
    { at: w('z1', 'inheritance', 0, 1.35), k: 'a mutex', v: 'the holder borrows the waiting task’s priority: 30 ms' },
    { at: w('z1', 'inheritance', 0, 1.7), k: 'the longest wait', v: 'the locked part, so keep it short' },
    { at: w('z1', 'inheritance', 0, 2.05), k: 'uxTaskPriorityGet(NULL)', v: 'shows the borrowed priority' },
    { at: w('z2', 'semaphores'), k: 'next', v: 'semaphores' },
  ],
};

/** SFX, cued from the same values as the visuals (absolute seconds) */
type Sfx = { t: number; kind: 'tick' | 'thump' | 'clack' | 'buzz' | 'blip'; f?: number; amp?: number };
const A = (s: SceneId, t: number) => +(sceneStart(s) + t).toFixed(2);
/** a real-time pass: a tick per log line, soft stopwatch ticks while the LED waits, then the verdict */
const realRun = (s: SceneId, go: number, run: Run, ok: boolean): Sfx[] => [
  ...run.logMs.slice(0, 3).map((m, i) => ({ t: A(s, go + m / 1000), kind: 'tick' as const, f: 2200 + 200 * i, amp: 0.06 })),
  ...(run.waited > 300 ? [0.25, 0.5, 0.75].map((d) => ({ t: A(s, go + run.needs / 1000 + d), kind: 'tick' as const, f: 1500, amp: 0.035 })) : []),
  { t: A(s, go + run.got / 1000), kind: ok ? ('blip' as const) : ('buzz' as const), amp: ok ? 0.07 : 0.09 },
];
export const SOUND: Sfx[] = [
  { t: A('want', WANT.led), kind: 'tick', f: 2600, amp: 0.07 },
  { t: A('want', WANT.moment), kind: 'blip', amp: 0.05 },
  { t: A('want', WANT.reads), kind: 'tick', f: 2400, amp: 0.07 },
  { t: A('want', WANT.low), kind: 'tick', f: 2200, amp: 0.07 },
  { t: A('want', WANT.lock), kind: 'clack', amp: 0.12 },
  { t: A('want', WANT.never), kind: 'tick', f: 3100, amp: 0.06 },
  // the kitchen: an order lands (tick), the chef switches (tick), the VIP is stuck (buzz), the pan changes hands (clack)
  { t: A('kitchen', KITCHEN.staff), kind: 'tick', f: 2200, amp: 0.07 },
  { t: A('kitchen', KITCHEN.big), kind: 'tick', f: 2400, amp: 0.07 },
  { t: A('kitchen', KITCHEN.switches), kind: 'tick', f: 2000, amp: 0.06 },
  { t: A('kitchen', KITCHEN.vip), kind: 'tick', f: 2800, amp: 0.07 },
  { t: A('kitchen', KITCHEN.wait), kind: 'buzz', amp: 0.07 },
  { t: A('kitchen', KITCHEN.gets), kind: 'clack', amp: 0.14 },
  { t: A('kitchen', KITCHEN.cpu), kind: 'tick', f: 2600, amp: 0.06 },
  { t: A('kitchen', KITCHEN.lock), kind: 'tick', f: 2600, amp: 0.06 },
  { t: A('kitchen', KITCHEN.mapLow), kind: 'tick', f: 2200, amp: 0.07 },
  { t: A('kitchen', KITCHEN.mapHigh), kind: 'tick', f: 2800, amp: 0.07 },
  { t: A('kitchen', KITCHEN.mapMed), kind: 'tick', f: 2400, amp: 0.07 },
  { t: A('flag', FLAG.code), kind: 'tick', f: 2000, amp: 0.08 },
  { t: A('flag', FLAG.flash), kind: 'thump', amp: 0.14 },
  ...realRun('flag', FLAG.go, RUN_FLAG, false),
  { t: A('flag', FLAG.lowTakes), kind: 'clack', amp: 0.1 },
  { t: A('flag', FLAG.mediumWakes), kind: 'tick', f: 2400, amp: 0.07 },
  { t: A('flag', FLAG.highWakes), kind: 'tick', f: 2800, amp: 0.07 },
  { t: A('flag', FLAG.done + 0.7), kind: 'clack', amp: 0.1 },
  { t: A('flag', FLAG.name), kind: 'thump', amp: 0.2 },
  { t: A('mutex', MUTEX.code), kind: 'tick', f: 2000, amp: 0.08 },
  { t: A('mutex', MUTEX.flash), kind: 'thump', amp: 0.14 },
  ...realRun('mutex', MUTEX.go, RUN_MUTEX, true),
  { t: A('mutex', MUTEX.clue), kind: 'tick', f: 3100, amp: 0.06 },
  { t: A('mutex', MUTEX.sticker), kind: 'blip', amp: 0.06 },
  { t: A('mutex', MUTEX.lends), kind: 'blip', amp: 0.05 },
  { t: A('mutex', MUTEX.gives + 0.3), kind: 'clack', amp: 0.12 },
  { t: A('mutex', MUTEX.drops), kind: 'tick', f: 2000, amp: 0.06 },
  { t: A('mutex', MUTEX.name), kind: 'thump', amp: 0.2 },
  { t: A('mutex', MUTEX.longest), kind: 'tick', f: 3100, amp: 0.06 },
  { t: A('code', CODE.one), kind: 'tick', f: 2200, amp: 0.05 },
  { t: A('code', CODE.two), kind: 'tick', f: 2400, amp: 0.05 },
  { t: A('code', CODE.three), kind: 'tick', f: 2600, amp: 0.05 },
  { t: A('code', CODE.led), kind: 'blip', amp: 0.04 },
  { t: A('inherit', INHERIT.get), kind: 'tick', f: 2600, amp: 0.07 },
  { t: A('inherit', INHERIT.null), kind: 'tick', f: 2850, amp: 0.07 },
  { t: A('inherit', INHERIT.flag1 - 0.9), kind: 'tick', f: 2400, amp: 0.06 },
  { t: A('inherit', INHERIT.mutex3 - 0.9), kind: 'blip', amp: 0.05 },
  { t: A('inherit', INHERIT.only), kind: 'tick', f: 2000, amp: 0.08 },
  { t: A('trap', TRAP.delay), kind: 'tick', f: 2000, amp: 0.08 },
  { t: A('trap', TRAP.waited), kind: 'buzz', amp: 0.08 },
  { t: A('trap', TRAP.loop), kind: 'tick', f: 2000, amp: 0.08 },
  { t: A('trap', TRAP.short), kind: 'blip', amp: 0.07 },
  { t: A('payoff', PAYOFF.word), kind: 'thump', amp: 0.14 },
  { t: A('payoff', PAYOFF.word2), kind: 'thump', amp: 0.2 },
];
