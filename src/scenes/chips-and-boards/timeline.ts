/**
 * chips-and-boards: the timeline. Single source of truth for picture AND sound.
 *
 * Setup 5. Animated explainer scenes plus one recorded take (capture/takes/chips-and-boards.ts):
 *   want      a board listing: ESP32-S3-WROOM-1-N16R8 · what it tells you · datasheet defined
 *   parts     board → module (lid off: crystal, flash, antenna) → chip (system on a chip)
 *   family    ten chips ESP-IDF v6.0 supports: ESP32 · S · C · H · P
 *   memory    desk / bookshelf / side table = RAM / flash / PSRAM · 512 KB vs 16 MB
 *   decode    the name piece by piece · chip names · the R8 pin trap (GPIO 35–37)
 *   w*        (take) espressif.com → SoCs → S3 table → datasheet → nomenclature, comparison →
 *             Modules → WROOM-1 → PDF → Table 1-1, the N16R8 row
 *   lid       which one is yours: the lid
 *   y*        (take) ESP-IDF terminal → python -m esptool flash-id → 16 MB + 8 MB = N16R8
 *   project   a new project uses 2 MB of flash and no PSRAM
 *   outro     recap · next up: Basic GPIO
 *
 * Times in VO are SCENE-RELATIVE; cues (EX) are absolute. Import-free apart from the take's JSON.
 *
 *   node scripts/vo-plan.ts chips-and-boards     # re-time from the voice
 *   npm run chips-and-boards                     # soundtrack + render
 */
import take from './take.json' with { type: 'json' };

export const FPS = 30;
export const SECTION = '0-setup';
/** Position in its module (intro = 0); prefixes the files in out/<section>/. */
export const NUMBER = 5;
export const VOICE = 'chatterbox:mair';

// ── generated: VO plan (node scripts/vo-plan.ts chips-and-boards) — do not edit by hand ──
export const VO_AT: Record<string, number> = {"a1":0.8,"a2":10.68,"a3":17.96,"a4":26.58,"p1":1,"p2":10.34,"p2b":20.42,"p2c":30.08,"p2d":41.62,"p3":53.82,"p4":60.1,"p5":67.54,"p6":84.22,"f1":1,"f2":8.16,"f3":17.2,"f4":22.28,"f5":31.28,"f6":42.12,"f7":48.84,"f8":55,"m1":1,"m2":7.36,"m3":12.84,"m4":23.1,"m5":28.06,"m6":37.62,"m6b":53.82,"m6c":66.48,"m7":72.64,"m8":78.98,"m9":90.68,"n1":1,"n2":4.08,"n3":9.64,"n4":17.1,"n5":28.5,"n6":42.7,"n7":48.64,"n8":59.54,"t1":77.52,"t2":80.56,"t3":88.7,"d1":1,"d2":0.4,"d3":0.5,"d4":9.38,"d5":0.4,"d6a":0.4,"d6":0.6,"d7":10.92,"d8":0.8,"d8b":0.6,"d9a":0.4,"d9b":0.4,"d9c":4.78,"y1":1,"y2":10.58,"y3":0.5,"y4":0.4,"y4b":6.04,"y5":0.6,"y6":7.88,"y7":1,"y8":11.5,"z1":1,"z2":14.98};
export const SCENE_DUR: Record<string, number> = {"want":33.12,"parts":93.58,"family":62.66,"memory":95.86,"decode":96.1,"wHome":8.06,"wSocs":6.98,"wTable":22.1,"wDs":4.86,"wToc":8.34,"wNom":18.4,"wMods":4.98,"wWroom":11.04,"wPdf":3.76,"wTable11":11.66,"lid":13.72,"yTerm":9.72,"yCmd":11.36,"yAns":15.14,"project":15.6,"outro":20.46};
export const VO_WORDS: Record<string, [string, number][]> = {
  a1: [["Let's",0],["say",0.42],["you're",0.52],["buying",0.8],["your",1.04],["first",1.32],["ESP32",1.64],["board.",2.82],["The",3.74],["shop's",3.88],["listing",4.2],["says",4.42],["ESP32",5.52],["S3,",6.16],["room",7.1],["1",7.32],["and",7.62],["16",8.04],["R8.",8.52]],
  a2: [["That",0],["long",0.36],["name",0.54],["isn't",0.74],["random.",1.04],["It",1.72],["tells",1.8],["you",2.08],["which",2.24],["chip",2.38],["is",2.6],["on",2.74],["the",2.84],["board,",2.96],["how",3.56],["much",3.68],["memory",3.88],["it",4.2],["has,",4.36],["and",4.92],["what",5.2],["kind",5.34],["of",5.58],["antenna",5.74],["it",6.1],["uses.",6.36]],
  a3: [["By",0],["the",0.26],["end",0.42],["of",0.58],["this",0.7],["video",0.88],["you'll",1.18],["be",1.74],["able",1.84],["to",2.02],["read",2.24],["every",2.36],["part",2.62],["of",2.94],["it,",3.04],["find",3.54],["the",3.74],["data",3.98],["sheet",4.22],["it",4.48],["comes",4.7],["from,",5.04],["and",5.42],["check",5.88],["which",6.2],["one",6.52],["is",6.78],["on",7],["your",7.28],["own",7.44],["desk.",7.7]],
  a4: [["A",0],["datasheet",0.34],["is",0.88],["the",1.12],["maker's",1.28],["official",1.7],["document",1.98],["for",2.42],["a",2.64],["part,",2.84],["what's",3.4],["inside",3.66],["it",4.04],["and",4.26],["all",4.7],["of",4.94],["its",5.06],["numbers.",5.22]],
  p1: [["First,",0],["three",0.84],["words",1.32],["you'll",1.82],["see",2.24],["everywhere,",2.4],["chip,",3.18],["module",3.84],["and",4.18],["board.",4.82],["Let's",6.14],["start",6.52],["with",6.7],["the",6.9],["board,",7.06],["because",7.5],["that's",7.72],["the",8],["part",8.06],["you",8.26],["plug",8.4],["in.",8.6]],
  p2: [["A",0],["development",0.28],["board",0.62],["has",1.06],["a",1.42],["USB",1.6],["connector,",1.94],["a",2.84],["small",2.96],["chip",3.2],["that",3.46],["turns",3.62],["USB",3.92],["into",4.48],["the",5.04],["serial",5.3],["connection",5.58],["the",6.02],["monitor",6.18],["uses,",6.46],["two",7.42],["buttons",7.6],["and",8.02],["two",8.36],["rows",8.54],["of",8.76],["pins.",8.96]],
  p2b: [["Boards",0],["wire",0.34],["that",0.76],["USB",1.02],["connector",1.42],["in",1.9],["one",2.38],["of",2.52],["two",2.66],["ways.",2.88],["Some",4.02],["go",4.14],["through",4.36],["a",4.6],["USB",4.8],["to",5.24],["serial",5.6],["chip",5.96],["like",6.32],["the",6.84],["CH343",7.02],["on",7.94],["my",8.64],["board.",8.82]],
  p2c: [["Others",0],["wire",0.42],["it",0.7],["straight",0.9],["to",1.22],["the",1.42],["ESP32,",1.54],["because",3.02],["chips",3.32],["like",3.62],["the",3.82],["S3",3.94],["have",4.4],["USB",4.66],["built",5.06],["-in.",5.36],["The",6.12],["original",6.42],["ESP32",6.8],["doesn't,",7.96],["so",8.8],["its",8.92],["boards",9.06],["always",9.38],["need",9.8],["the",10.06],["serial",10.26],["chip.",10.6]],
  p2d: [["And",0],["some",0.3],["boards,",0.58],["like",1.1],["mine,",1.34],["have",1.92],["both.",2.04],["Two",2.92],["USB",3.08],["connectors,",3.5],["one",4.34],["through",4.48],["the",4.68],["serial",4.88],["chip",5.1],["and",5.44],["one",6],["straight",6.3],["to",6.58],["the",6.8],["ESP32.",6.92],["Either",8.96],["one",9.2],["can",9.46],["flash",9.66],["the",10],["board",10.24],["and",10.48],["show",10.7],["the",10.92],["monitor.",11.1]],
  p3: [["The",0],["silver",0.3],["box",0.58],["in",0.94],["the",1.16],["middle",1.26],["is",1.42],["the",1.66],["module.",1.82],["Under",2.74],["its",2.94],["metal",3.08],["lid,",3.42],["there",4.04],["is",4.18],["a",4.3],["small",4.44],["circuit",4.74],["of",5.14],["its",5.36],["own.",5.48]],
  p4: [["It",0],["holds",0.32],["a",0.6],["crystal",0.8],["that",1.1],["keeps",1.3],["time,",1.6],["a",2.52],["flash",2.62],["chip,",2.88],["and",3.64],["the",3.76],["antenna,",3.88],["which",4.54],["is",4.66],["the",4.84],["wavy",5],["line",5.36],["printed",5.68],["at",6.1],["the",6.28],["end.",6.42]],
  p5: [["And",0.04],["the",0.48],["black",0.64],["square",0.82],["in",1.1],["the",1.28],["middle",1.38],["is",1.54],["the",1.74],["chip,",1.9],["the",2.82],["ESP32",2.88],["itself.",3.94],["One",5.22],["chip",5.4],["holds",5.62],["the",5.92],["processor,",6.12],["the",7.04],["memory,",7.16],["the",7.8],["radio,",7.88],["and",8.66],["the",8.8],["peripherals,",8.96],["which",9.84],["are",10.2],["its",10.32],["built",10.48],["-in",10.76],["helpers",10.98],["for",11.36],["things",11.64],["like",11.84],["timers",12.06],["and",12.58],["pins.",12.92],["That's",14.02],["why",14.32],["it's",14.46],["called",14.7],["a",14.88],["system",15.06],["on",15.32],["a",15.5],["chip.",15.68]],
  p6: [["So",0],["the",0.3],["module",0.44],["is",0.72],["the",1.02],["chip",1.16],["plus",1.38],["everything",1.56],["it",1.98],["needs",2.16],["to",2.4],["run,",2.62],["tested",3.18],["and",3.38],["certified,",3.64],["and",4.52],["the",4.78],["board",4.94],["is",5.18],["the",5.36],["module",5.52],["plus",5.84],["what",6.14],["you",6.44],["need",6.62],["to",6.82],["use",7.04],["it",7.3],["from",7.48],["your",7.8],["computer.",7.98]],
  f1: [["ESP32",0.54],["isn't",1.06],["just",1.42],["one",1.6],["chip",1.8],["though,",2.08],["it's",2.64],["a",2.88],["family,",3],["and",3.78],["ESP",3.82],["-IDF",4.32],["version",4.86],["6",5.08],["supports",5.44],["10",5.82],["of",6.06],["its",6.18],["members.",6.3]],
  f2: [["The",0],["first",0.26],["one",0.56],["is",0.74],["simply",0.92],["called",1.18],["ESP32.",1.52],["It",3.08],["has",3.3],["two",3.48],["cores,",3.72],["Wi",4.54],["-Fi",4.64],["and",4.92],["Bluetooth,",5.18],["both",6.04],["the",6.14],["classic",6.3],["kind",6.58],["and",6.92],["Bluetooth",7.12],["low",7.48],["energy.",7.84]],
  f3: [["The",0],["newer",0.3],["ones",0.56],["have",0.86],["a",1.08],["letter",1.24],["after",1.46],["the",1.82],["dash,",2.02],["and",2.62],["the",2.68],["letter",2.84],["tells",3.02],["you",3.3],["what",3.52],["the",3.68],["chip",3.84],["is",4],["for.",4.2]],
  f4: [["S",0],["chips",0.26],["are",0.48],["the",0.72],["powerful",0.88],["ones",1.2],["with",1.54],["the",2.1],["most",2.26],["features.",2.52],["The",3.56],["S3",3.64],["on",4.12],["my",4.44],["board",4.64],["has",4.88],["two",5.1],["cores",5.38],["Wi",5.78],["-Fi",6.16],["and",6.42],["Bluetooth,",6.78],["low",7.82],["energy",7.98]],
  f5: [["Sea",0],["chips",0.32],["are",0.58],["made",0.88],["to",1.02],["cost",1.22],["less",1.42],["and",1.78],["they",2.4],["use",2.54],["a",2.76],["different",2.92],["kind",3.2],["of",3.42],["processor",3.56],["called",4.04],["RISC",4.64],["-V.",4.96],["Some",6.24],["of",6.5],["them",6.64],["add",6.74],["Wi",6.94],["-Fi",7.18],["6",7.32],["or",7.72],["the",8.02],["smart",8.18],["home",8.38],["radios",8.58],["called",8.98],["Thread",9.36],["and",9.68],["Zigbee.",9.9]],
  f6: [["H",0],["-chips",0.42],["have",0.8],["no",1.28],["Wi",1.44],["-Fi",1.66],["at",1.92],["all.",2.16],["They",2.88],["talk",2.94],["Bluetooth,",3.18],["Low",4.04],["Energy,",4.16],["Thread",5.02],["and",5.16],["Zigbee.",5.6]],
  f7: [["and",0],["the",0.26],["P4",0.38],["has",0.78],["no",1.08],["radio.",1.32],["It",2.04],["has",2.24],["two",2.4],["fast",2.7],["cores",3.1],["and",3.42],["it",3.86],["is",3.96],["made",4.12],["for",4.28],["screens",4.48],["and",4.8],["cameras.",5.02]],
  f8: [["Every",0],["chip",0.52],["in",0.78],["the",0.92],["family",1.02],["has",1.34],["its",1.6],["own",1.8],["data",2.04],["sheet",2.34],["and",2.66],["each",3.18],["one",3.34],["starts",3.52],["with",3.96],["the",4.34],["same",4.5],["section",4.84],["how",5.3],["its",5.82],["names",6.02],["work.",6.36]],
  m1: [["Before",0],["we",0.4],["read",0.58],["the",0.72],["name,",0.86],["we",1.48],["need",1.54],["three",1.72],["kinds",2],["of",2.42],["memory,",2.64],["because",3.36],["that",3.62],["is",3.86],["what",4],["most",4.18],["of",4.54],["the",4.74],["name",4.84],["is",5.06],["about.",5.24]],
  m2: [["Picture",0],["yourself",0.36],["working",0.74],["at",1.04],["a",1.2],["workbench.",1.3],["The",2.18],["bench",2.28],["is",2.48],["small,",2.66],["but",3.26],["everything",3.38],["on",3.74],["it",3.96],["is",4.1],["right",4.3],["at",4.52],["hand.",4.66]],
  m3: [["That's",0],["the",0.52],["RAM,",0.64],["the",1.26],["chip's",1.34],["working",1.74],["memory.",1.98],["The",3.06],["values",3.24],["your",3.6],["program",3.84],["is",4.28],["working",4.5],["on",4.86],["live",5.1],["there",5.46],["while",5.88],["it",6.18],["runs.",6.34],["RAM",7.48],["is",7.66],["fast",7.86],["and",8.34],["it's",8.78],["inside",9],["the",9.3],["chip.",9.48]],
  m4: [["But",0],["when",0.28],["the",0.48],["power",0.62],["goes",0.86],["off,",1.12],["the",1.56],["bench",1.58],["is",1.82],["cleared.",2.02],["RAM",3.02],["forgets",3.2],["everything.",3.68]],
  m5: [["The",0],["bookshelf",0.28],["is",0.76],["the",1.04],["flash.",1.16],["That",2.06],["is",2.16],["where",2.28],["your",2.44],["program",2.66],["is",2.96],["stored,",3.18],["and",3.86],["it",3.88],["keeps",4],["everything",4.22],["with",4.68],["the",4.92],["power",5.1],["off.",5.38],["When",6.26],["you",6.38],["flash",6.54],["a",6.78],["board,",6.98],["this",7.7],["is",7.8],["what",7.94],["you",8.1],["write",8.26],["to.",8.48]],
  m6: [["Some",0],["boards",0.36],["also",0.64],["have",1.02],["a",1.54],["big",1.74],["extra",1.98],["table",2.48],["next",2.9],["to",3.26],["the",3.46],["bench.",3.6],["That's",4.36],["the",4.78],["PS",4.88],["RAM,",5.3],["Extra",6],["Working",6.44],["Memory.",6.94],["It",7.92],["holds",8.14],["much",8.42],["more",8.7],["than",8.98],["the",9.14],["RAM,",9.26],["but",9.84],["it's",10.02],["a",10.38],["step",10.38],["away",10.58],["so",10.98],["it's",11.36],["slower.",11.66],["And",12.68],["like",12.8],["the",12.96],["bench,",13.18],["it's",13.82],["cleared",14.1],["when",14.36],["the",14.7],["power",14.86],["goes",15.04],["off.",15.3]],
  m6b: [["PSRAM",0.1],["stands",0.66],["for",1.12],["pseudo",1.54],["-static",1.9],["RAM.",2.42],["It's",3.24],["made",3.38],["from",3.56],["a",3.9],["cheaper",4.12],["kind",4.36],["of",4.64],["memory",4.82],["that",5.1],["has",5.58],["to",5.74],["keep",5.94],["refreshing",6.1],["itself.",6.52],["But",7.6],["it",7.7],["does",7.82],["that",7.98],["on",8.18],["its",8.36],["own,",8.5],["so",9],["to",9.16],["your",9.32],["program",9.46],["it",9.92],["works",10.38],["just",10.68],["like",10.96],["ordinary",11.3],["RAM.",11.74]],
  m6c: [["We'll",0],["look",0.28],["at",0.42],["RAM,",0.6],["PSRAM",1.24],["and",1.78],["the",2.04],["rest",2.16],["of",2.32],["the",2.48],["memory",2.58],["in",2.92],["much",3.44],["more",3.68],["detail",3.96],["later",4.26],["in",4.6],["the",4.76],["course.",4.84]],
  m7: [["On",0],["every",0.16],["ESP32",0.44],["-S3,",1.52],["the",2.6],["RAM",2.7],["is",2.92],["the",3.08],["same",3.2],["size,",3.48],["512",4.24],["kilobytes.",5.04]],
  m8: [["The",0],["flash",0.28],["and",0.6],["the",0.94],["PS",1.1],["RAM",1.38],["are",1.66],["what",2.2],["change",2.36],["from",2.84],["one",3.12],["board",3.42],["to",3.74],["the",4.1],["next",4.24],["and",4.58],["they",5.04],["are",5.2],["measured",5.28],["in",5.58],["megabytes.",5.84],["16",7.22],["megabytes",7.64],["of",8.2],["flash",8.34],["holds",8.64],["32",9.02],["times",9.52],["as",9.9],["much",10.1],["as",10.42],["the",10.7],["RAM.",10.86]],
  m9: [["That's",0.02],["why",0.42],["the",0.56],["RAM",0.74],["isn't",0.9],["in",1.28],["the",1.4],["name,",1.52],["but",2.3],["the",2.4],["Flash",2.52],["and",2.84],["the",3.22],["PSRAM",3.32],["are.",3.84]],
  n1: [["Now",0],["let's",0.24],["read",0.56],["the",0.68],["name,",0.86],["one",1.48],["piece",1.64],["at",1.9],["a",2.06],["time.",2.18]],
  n2: [["ESP32",0.4],["-S3",0.96],["is",1.42],["the",1.7],["chip",1.84],["family,",2.06],["so",2.92],["this",3.06],["module",3.22],["has",3.56],["an",3.82],["S3",3.98],["inside.",4.44]],
  n3: [["Room",0],["is",0.38],["the",0.64],["type",0.8],["of",1.04],["module.",1.28],["Room",2.3],["is",2.44],["the",2.68],["larger",2.86],["one",3.22],["with",3.46],["room",3.84],["for",4.04],["extra",4.26],["memory.",4.66],["The",5.68],["small",5.78],["one",6.02],["is",6.18],["called",6.3],["Mini.",6.58]],
  n4: [["The",0],["1",0.28],["is",0.54],["the",0.8],["version",1],["of",1.32],["the",1.5],["module.",1.66],["If",2.34],["you",2.52],["see",2.66],["one",2.88],["U",3.24],["instead,",3.52],["the",4.58],["U",4.64],["means",4.94],["it",5.4],["has",5.58],["a",5.72],["connector",5.88],["for",6.28],["an",6.58],["outside",6.74],["antenna",7.22],["instead",7.76],["of",8.52],["the",8.98],["antenna",9.12],["printed",9.48],["on",9.9],["the",10.12],["module.",10.26]],
  n5: [["Then",0],["come",0.36],["the",0.66],["memories.",0.84],["N16",1.84],["means",2.42],["16",2.96],["megabytes",3.82],["of",4.44],["flash.",4.64],["The",5.48],["N",5.64],["says",5.84],["the",6.14],["flash",6.32],["is",6.6],["made",6.78],["for",7.06],["normal",7.24],["temperatures",7.58],["up",8.12],["to",8.58],["85",8.8],["degrees",9.32],["and",9.9],["H",10.46],["there",10.74],["means",11.04],["high",11.36],["temperatures",11.64],["up",12.2],["to",12.76],["105.",12.94]],
  n6: [["R8",0.04],["means",0.56],["8",0.92],["megabytes",1.28],["of",1.88],["PS",2.16],["RAM.",2.46],["If",3.18],["there",3.36],["is",3.5],["no",3.62],["R,",3.8],["there",4.26],["is",4.38],["no",4.48],["PS",4.66],["RAM.",5.02]],
  n7: [["So",0],["an",0.32],["N4",0.54],["module",0.96],["has",1.44],["4MB",2.04],["of",2.76],["flash",3.04],["and",3.34],["no",3.62],["PSRAM,",3.9],["and",5.36],["an",5.44],["N8R2",5.54],["has",6.62],["8MB",7.04],["of",7.78],["flash",8.04],["and",8.38],["2",8.96],["of",9.22],["PSRAM.",9.48]],
  n8: [["The",0],["chips",0.28],["themselves",0.58],["are",1.1],["named",1.44],["the",1.74],["same",2.02],["way.",2.34],["Inside",3.22],["an",3.64],["R8",3.88],["module",4.34],["sits",4.74],["an",5.08],["ESP32S3R8,",5.3],["an",8.56],["S3",8.64],["with",9.2],["8",9.6],["megabytes",9.94],["of",10.6],["PS",10.8],["RAM",11.26],["inside",11.64],["the",12.36],["chip.",12.62],["The",13.5],["16",13.62],["megabytes",14.12],["of",14.74],["flash",14.9],["is",15.22],["a",15.64],["separate",15.84],["chip",16.1],["on",16.36],["the",16.56],["module.",16.68]],
  t1: [["That",0],["R8",0.24],["matters",0.86],["for",1.28],["your",1.58],["wiring",1.72],["too.",2.12]],
  t2: [["On",0],["an",0.28],["R8",0.42],["module,",0.74],["pins",1.3],["35,",1.42],["36",2.16],["and",2.56],["37",2.82],["are",3.24],["wired",3.54],["to",3.94],["the",4.42],["PS",4.56],["RAM",4.94],["inside,",5.2],["so",6.02],["your",6.24],["program",6.38],["cannot",6.76],["use",7.1],["them.",7.42]],
  t3: [["So",0],["if",0.28],["your",0.48],["board",0.62],["says",0.88],["R8,",1.14],["leave",2.16],["those",2.32],["three",2.62],["pins",2.88],["alone",3.16],["and",3.5],["pick",3.9],["other",4.1],["pins",4.42],["for",4.74],["your",4.98],["LEDs",5.12],["and",5.5],["buttons.",5.9]],
  d1: [["So",0],["where",0.3],["do",0.5],["these",0.64],["names",0.84],["come",1.12],["from?",1.38],["From",2.08],["the",2.3],["datasheets,",2.5],["and",3.14],["they're",3.64],["all",3.84],["on",4],["Espressif's",4.18],["website,",4.8],["espressif",5.66],[".com",6.14]],
  d2: [["Point",0],["it",0.36],["at",0.52],["Hardware",0.72],["in",1.12],["the",1.4],["menu",1.52],["and",1.78],["click",2.22],["SoCs.",2.48],["SoC",3.86],["is",4.22],["short",4.38],["for",4.6],["System",4.98],["on",5.48],["a",5.78],["Chip.",5.96]],
  d3: [["Each",0],["family",0.46],["has",0.78],["a",0.98],["table.",1.14],["Here's",2.06],["the",2.24],["ESP32",2.34],["-S3,",3.3],["one",4.44],["row",4.58],["per",4.8],["chip",5],["with",5.36],["its",5.64],["RAM,",5.78],["its",6.52],["flash",6.58],["and",6.94],["its",7.32],["PS",7.5],["RAM.",7.96]],
  d4: [["Every",0],["S3",0.58],["has",1.04],["512",1.32],["kilobytes",2.28],["of",2.98],["RAM.",3.18],["The",4.24],["S3",4.32],["R8",4.74],["has",5.2],["8",5.72],["megabytes",6.04],["of",6.54],["PSRAM",6.68],["inside",7.16],["and",7.68],["the",8.42],["S3",8.54],["FN8",8.98],["has",9.78],["8",10.36],["megabytes",10.68],["of",11.28],["flash.",11.58]],
  d5: [["Click",0],["the",0.34],["icon",0.56],["in",0.92],["the",1.1],["datasheet",1.26],["column,",1.78],["and",2.54],["the",2.58],["chips",2.72],["datasheet",2.94],["opens.",3.6]],
  d6a: [["Section",0],["1",0.4],["compares",0.76],["the",1.48],["chips",1.7],["in",1.96],["the",2.22],["series.",2.38],["Open",3.36],["it",3.58],["and",3.74],["click",4.18],["Nomenclature,",4.48],["which",5.74],["means",5.9],["how",6.22],["the",6.7],["names",6.88],["work.",7.14]],
  d6: [["This",0],["figure",0.32],["is",0.64],["the",0.9],["key",1.08],["to",1.28],["the",1.54],["names.",1.66],["F",2.62],["means",2.82],["flash",3.2],["inside",3.58],["the",4.02],["chip,",4.24],["R",5.16],["means",5.3],["PS",5.68],["RAM",6.08],["and",6.42],["the",6.96],["number",7.1],["after",7.32],["each",7.64],["one",7.9],["is",8.16],["its",8.34],["size",8.5],["in",8.9],["megabytes.",9.16]],
  d7: [["and",0],["under",0.26],["it",0.46],["the",0.62],["comparison",0.78],["table",1.22],["lists",1.62],["every",1.86],["S3",2.26],["chip",2.88],["with",3.2],["the",3.72],["flash",3.88],["and",4.18],["the",4.44],["PS",4.56],["RAM",4.82],["inside",5.16],["each",5.94],["one.",6.36]],
  d8: [["For",0],["Modules,",0.28],["close",1.12],["the",1.34],["datasheet",1.6],["and",2.14],["open",2.6],["the",2.9],["Modules",3.12],["tab.",3.48]],
  d8b: [["Further",0],["down",0.32],["is",0.7],["the",0.94],["ESP32S3",1.06],["Room",3.1],["1.",3.36],["Its",4.12],["row",4.28],["lists",4.54],["the",4.84],["chips",5.06],["it",5.4],["can",5.62],["have",5.8],["inside",6.02],["and",6.46],["the",6.98],["flash",7.1],["and",7.36],["PS",7.62],["RAM",8],["sizes",8.62],["it",9.12],["comes",9.3],["with.",9.58]],
  d9a: [["Click",0],["its",0.34],["datasheet",0.62],["icon.",1.14],["This",1.86],["one",2.02],["opens",2.18],["as",2.5],["a",2.64],["PDF.",2.76]],
  d9b: [["On",0],["page",0.16],["3",0.46],["is",0.84],["the",1.04],["series",1.2],["comparison",1.5],["with",2.16],["one",2.72],["row",3],["per",3.2],["module.",3.42]],
  d9c: [["And",0],["here's",0.28],["the",0.58],["N16",0.68],["R8,",1.4],["16",2.58],["megabytes",2.98],["of",3.5],["flash",3.66],["and",3.96],["8",4.42],["megabytes",4.66],["of",5.16],["PS",5.32],["RAM.",5.6]],
  y1: [["So",0],["which",0.2],["one",0.44],["is",0.64],["on",0.76],["your",0.9],["desk?",1.04],["First",2],["look",2.2],["at",2.44],["the",2.58],["module's",2.7],["metal",3.12],["lid,",3.28],["its",3.92],["name",4.08],["is",4.28],["printed",4.46],["on",4.68],["it,",4.88],["and",5.52],["on",5.76],["mine",5.9],["so",6.2],["is",6.62],["the",6.76],["memory",6.9],["code",7.14],["N16R8.",7.58]],
  y2: [["To",0],["be",0.18],["sure",0.34],["of",0.56],["the",0.72],["memory,",0.82],["ask",1.62],["the",1.8],["board",2],["itself.",2.16]],
  y3: [["In",0],["VS",0.22],["Code",0.6],["open",0.94],["an",1.36],["ESP",1.6],["-IDF",2.3],["terminal,",3.1],["click",3.82],["this",4.16],["icon",4.42],["in",4.72],["the",4.92],["status",5.06],["bar,",5.3],["then",6.32],["click",6.66],["Maximize",6.98],["Panel",7.58],["to",7.88],["give",8.24],["it",8.38],["room.",8.54]],
  y4: [["Type",0],["python",0.34],["-m",0.9],["esptool",1.64],["flash",2.62],["-id",3.14],["and",3.86],["press",4.48],["Enter.",4.76]],
  y4b: [["ESP",0],["tool",0.46],["is",0.8],["the",0.94],["program",1.1],["that",1.4],["flashes",1.64],["your",2.02],["board",2.26],["and",2.58],["it",2.98],["can",3.08],["also",3.2],["ask",3.48],["the",3.86],["chip",4.06],["what",4.28],["it",4.52],["is.",4.64]],
  y5: [["Here",0],["is",0.36],["the",0.54],["answer.",0.7],["The",1.54],["chip",1.64],["is",1.88],["an",2.1],["ESP32",2.22],["-S3",3.38],["with",4.06],["8MB",4.54],["of",5.22],["PSRAM",5.56],["inside",6.08],["it.",6.4]],
  y6: [["and",0],["the",0.26],["flash",0.4],["it",0.68],["found",0.84],["is",1.22],["16",1.48],["megabytes.",1.88],["16",3.14],["and",3.48],["8,",3.8],["this",4.34],["board",4.48],["has",4.78],["an",5],["N16R8.",5.12]],
  y7: [["One",0],["thing",0.36],["to",0.5],["know",0.64],["though,",0.82],["a",1.32],["new",1.36],["project",1.56],["only",1.94],["uses",2.28],["two",2.66],["megabytes",3],["of",3.62],["the",3.92],["flash",4.04],["and",4.34],["none",4.9],["of",5.1],["the",5.26],["PS",5.38],["RAM,",5.68],["whatever",6.4],["your",6.6],["board",6.8],["has.",7.02],["That",8.06],["is",8.2],["the",8.34],["warning",8.52],["you",8.76],["saw",8.98],["in",9.24],["the",9.36],["last",9.46],["video.",9.7]],
  y8: [["How",0],["much",0.28],["of",0.52],["it",0.64],["your",0.76],["program",0.9],["uses",1.24],["is",1.68],["a",1.98],["setting",2.16],["in",2.38],["each",2.56],["project.",2.7]],
  z1: [["So,",0],["to",0.64],["read",0.7],["a",0.96],["board's",1.18],["name,",1.56],["the",2.26],["letter",2.38],["after",2.58],["ESP32",2.92],["is",3.94],["the",4.34],["family,",4.5],["N",5.38],["and",5.68],["a",5.88],["number",6.02],["is",6.24],["the",6.46],["flash,",6.6],["R",7.46],["and",7.6],["a",7.88],["number",8.02],["is",8.24],["the",8.66],["PSRAM,",8.9],["and",10.5],["the",10.7],["datasheet's",10.88],["first",11.54],["section",11.7],["explains",12.08],["the",12.7],["rest.",12.9]],
  z2: [["Next",0],["up",0.3],["is",0.5],["basic",0.7],["GPIO.",1.14]],
};
// ── end generated ──

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9.]/g, '').replace(/\.$/, '');
export const at = (id: string) => VO_AT[id] ?? 0;
/** Scene-relative time of the n-th word starting with `word` in line `id`. */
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

// ── the take ───────────────────────────────────────────────────────────────

export type Box = [x: number, y: number, w: number, h: number];
type Ev = { t: number; id: string; box?: number[]; text?: string };
const EVENTS = take.events as Ev[];
export const TAKE_SIZE = take.size as [number, number];
export const TAKE_SRC = 'chips-and-boards/take.mp4';
const LENIENT = typeof process !== 'undefined' && !!process.env?.TIMELINE_LENIENT;
export function ev(id: string): Ev {
  const e = EVENTS.find((x) => x.id === id) ?? (LENIENT ? { t: 0, id } : undefined);
  if (!e) throw new Error(`take.json has no event "${id}" (re-record: npm run chips-and-boards:take)`);
  return e;
}
export const tk = (id: string) => (id === 'BEGIN' ? 0 : id === 'END' ? take.duration - 0.05 : ev(id).t);
export const box = (id: string) => ev(id).box as Box;

// ── scenes ─────────────────────────────────────────────────────────────────

/** A scene that plays a stretch of the take. `lead`: scene time the stretch starts (holds its
 *  first frame until then); `maxRate`: speed-up allowed for dead time (page loads). */
type Clip = { from: string; to: string; maxRate?: number; lead?: number };
/** Lead that lands take event `click` (played at 1×) on scene time `word`. */
const land = (word: number, from: string, click: string) => +(word - (tk(click) - tk(from))).toFixed(2);
const hold = (id: string): Clip => ({ from: id, to: id });

const DEFS: { id: string; clip?: Clip }[] = [
  { id: 'want' },
  { id: 'parts' },
  { id: 'family' },
  { id: 'memory' },
  { id: 'decode' },
  // ── where the datasheets are (take) ──
  { id: 'wHome', clip: hold('begin') },
  { id: 'wSocs', clip: { from: 'hw-hover', to: 'socs', lead: w('d2', 'hardware'), maxRate: 2 } },
  { id: 'wTable', clip: { from: 's3-scroll', to: 's3-table', lead: 0.3 } },
  // the take waits on the table before the click: cut (same picture), the click lands on "Click"
  { id: 'wDs', clip: { from: 'ds-click', to: 'ds', lead: w('d5', 'click'), maxRate: 3 } },
  { id: 'wToc', clip: { from: 'ds', to: 'nomen', lead: land(w('d6a', 'open'), 'ds', 'toc1-click') } },
  { id: 'wNom', clip: hold('nomen') },
  // the Modules page takes ~9 s to load: sped up
  { id: 'wMods', clip: { from: 'ds-close', to: 'mods', lead: land(w('d8', 'modules', 1), 'ds-close', 'mod-click'), maxRate: 4 } },
  { id: 'wWroom', clip: { from: 'wroom-scroll', to: 'wroom-row', lead: 0.3 } },
  { id: 'wPdf', clip: { from: 'wroom-ds-click', to: 'pdf', lead: w('d9a', 'click'), maxRate: 3 } },
  { id: 'wTable11', clip: { from: 'thumb3-click', to: 'row-n16r8', lead: w('d9b', 'page') } },
  // ── which one is yours ──
  { id: 'lid' },
  { id: 'yTerm', clip: { from: 'back-vsc', to: 'max-click', lead: land(w('y3', 'click'), 'back-vsc', 'term-click') } },
  // the panel's resize (and VS Code's size overlay) is cut: max-click → maxed
  { id: 'yCmd', clip: { from: 'cmd-typing', to: 'cmd-enter', lead: w('y4', 'type') } },
  { id: 'yAns', clip: { from: 'cmd-enter', to: 'answer' } },
  { id: 'project' },
  { id: 'outro' },
];

export const TAIL: Record<string, number> = {
  want: 1.0, parts: 1.0, family: 1.0, memory: 1.0, decode: 1.2,
  wHome: 0.4, wSocs: 0.5, wTable: 0.8, wDs: 0.4, wToc: 0.4, wNom: 0.8, wMods: 0.4, wWroom: 0.6, wPdf: 0.3, wTable11: 1.0,
  lid: 0.6, yTerm: 0.4, yCmd: 0.4, yAns: 1.0, project: 1.0, outro: 3.5,
};

const span = (c: Clip) => tk(c.to) - tk(c.from);
export const SCENES = DEFS.map((d) => ({
  id: d.id,
  clip: d.clip,
  dur: +Math.max(SCENE_DUR[d.id] ?? 4, d.clip ? (d.clip.lead ?? 0) + span(d.clip) / (d.clip.maxRate ?? 1) : 0).toFixed(2),
}));
export type SceneId = string;
export function sceneStart(id: SceneId): number {
  let t = 0;
  for (const s of SCENES) {
    if (s.id === id) return t;
    t += s.dur;
  }
  throw new Error(`no scene ${id}`);
}
export const sceneDur = (id: SceneId) => SCENES.find((s) => s.id === id)!.dur;
export const sceneEnd = (id: SceneId) => sceneStart(id) + sceneDur(id);
export const SECONDS = SCENES.reduce((a, s) => a + s.dur, 0);
export const CHIPS_FRAMES = Math.round(SECONDS * FPS);

/** The two stretches of the video that show the take: [start, end) in output seconds. */
export const TAKE_PARTS: [number, number][] = [
  [sceneStart('wHome'), sceneEnd('wTable11')],
  [sceneStart('yTerm'), sceneEnd('yAns')],
];

/** Output time → take time: each take scene holds, plays its stretch, then holds. */
export function takeTime(t: number): number {
  let t0 = 0;
  let last = 0;
  for (const s of SCENES) {
    if (s.clip) {
      const a = tk(s.clip.from);
      const len = span(s.clip);
      if (t < t0 + s.dur) {
        if (t < t0) return last;
        const lead = s.clip.lead ?? 0;
        const rate = Math.max(1, len / (s.dur - lead));
        return Math.min(a + len, a + Math.max(0, t - t0 - lead) * rate);
      }
      last = a + len;
    }
    t0 += s.dur;
  }
  return last;
}
/** Output time at which the video reaches take event `id`. */
export function whenTake(id: string): number {
  const t = tk(id);
  let t0 = 0;
  for (const s of SCENES) {
    if (s.clip) {
      const a = tk(s.clip.from);
      const len = span(s.clip);
      if (t >= a && t <= a + len && (len > 0 || t === a)) {
        const lead = s.clip.lead ?? 0;
        const rate = Math.max(1, len / Math.max(0.01, s.dur - lead));
        return +(t0 + lead + (len > 0 ? (t - a) / rate : 0)).toFixed(2);
      }
    }
    t0 += s.dur;
  }
  if (LENIENT) return 0;
  throw new Error(`take event ${id} is in no scene`);
}

// ── narration ──────────────────────────────────────────────────────────────

export type VoLine = { id: string; scene: SceneId; at: number; text: string; say?: string; pause?: number };
/** House forms: "VS Code" as letters; PSRAM as P S RAM; part numbers spelled out where they're read. */
const voiced = (s: string) =>
  s
    .replace(/VS Code/g, 'V S Code')
    .replace(/\bPSRAM\b/g, 'P S RAM');
const L = (id: string, scene: SceneId, text: string, say?: string, pause?: number): VoLine => {
  const v = voiced(say ?? text);
  return { id, scene, at: at(id), text, say: v === text ? undefined : v, pause };
};
const PN = 'ESP32 S3, Wroom 1, N16 R8';

export const VO: VoLine[] = [
  // ── want ──
  L('a1', 'want', "Let's say you're buying your first ESP32 board. The shop's listing says: ESP32-S3-WROOM-1-N16R8.", `Let's say you're buying your first ESP32 board. The shop's listing says: ${PN}.`, 0.8),
  L('a2', 'want', "That long name isn't random. It tells you which chip is on the board, how much memory it has, and what kind of antenna it uses.", undefined, 0.8),
  L('a3', 'want', "By the end of this video, you'll be able to read every part of it, find the datasheet it comes from, and check which one is on your own desk.", undefined, 0.6),
  L('a4', 'want', "A datasheet is the maker's official document for a part: what's inside it, and all of its numbers.", undefined, 0.5),

  // ── parts ──
  L('p1', 'parts', "First, three words you'll see everywhere: chip, module and board. Let's start with the board, because that's the part you plug in.", undefined, 1.0),
  L('p2', 'parts', 'A development board has a USB connector, a small chip that turns USB into the serial connection the monitor uses, two buttons, and two rows of pins.', undefined, 0.5),
  L('p2b', 'parts', 'Boards wire that USB connector in one of two ways. Some go through a USB-to-serial chip, like the CH343 on my board.', 'Boards wire that USB connector in one of two ways. Some go through a USB to serial chip, like the C H 3 4 3 on my board.', 0.8),
  L('p2c', 'parts', "Others wire it straight to the ESP32, because chips like the S3 have USB built in. The original ESP32 doesn't, so its boards always need the serial chip.", "Others wire it straight to the ESP32, because chips like the S3 have USB built in. The original ESP32 doesn't, so its boards always need the serial chip.", 0.6),
  L('p2d', 'parts', 'And some boards, like mine, have both: two USB connectors, one through the serial chip, and one straight to the ESP32. Either one can flash the board, and show the monitor.', undefined, 0.6),
  L('p3', 'parts', 'The silver box in the middle is the module. Under its metal lid, there is a small circuit of its own.', undefined, 0.8),
  L('p4', 'parts', 'It holds a crystal that keeps time, a flash chip, and the antenna, which is the wavy line printed at the end.', undefined, 0.5),
  L('p5', 'parts', "And the black square in the middle is the chip: the ESP32 itself. One chip holds the processor, the memory, the radio, and the peripherals, which are its built-in helpers for things like timers and pins. That's why it's called a system on a chip.", undefined, 0.8),
  L('p6', 'parts', 'So the module is the chip plus everything it needs to run, tested and certified. And the board is the module plus what you need to use it from your computer.', undefined, 0.8),

  // ── family ──
  L('f1', 'family', "ESP32 isn't just one chip, though. It's a family, and ESP-IDF version six supports ten of its members.", undefined, 1.0),
  L('f2', 'family', 'The first one is simply called ESP32. It has two cores, Wi-Fi, and Bluetooth, both the classic kind and Bluetooth Low Energy.', undefined, 0.6),
  L('f3', 'family', 'The newer ones have a letter after the dash, and the letter tells you what the chip is for.', undefined, 0.8),
  L('f4', 'family', 'S chips are the powerful ones, with the most features. The S3 on my board has two cores, Wi-Fi, and Bluetooth Low Energy.', undefined, 0.6),
  L('f5', 'family', 'C chips are made to cost less, and they use a different kind of processor, called RISC-V. Some of them add Wi-Fi 6, or the smart-home radios called Thread and Zigbee.', 'C chips are made to cost less, and they use a different kind of processor, called risk five. Some of them add Wi-Fi six, or the smart-home radios called Thread and Zig bee.', 0.6),
  L('f6', 'family', 'H chips have no Wi-Fi at all. They talk Bluetooth Low Energy, Thread and Zigbee.', 'H chips have no Wi-Fi at all. They talk Bluetooth Low Energy, Thread and Zig bee.', 0.6),
  L('f7', 'family', 'And the P4 has no radio. It has two fast cores, and it is made for screens and cameras.', undefined, 0.6),
  L('f8', 'family', 'Every chip in the family has its own datasheet, and each one starts with the same section: how its names work.', undefined, 0.8),

  // ── memory ──
  L('m1', 'memory', 'Before we read the name, we need three kinds of memory, because that is what most of the name is about.', undefined, 1.0),
  L('m2', 'memory', 'Picture yourself working at a workbench. The bench is small, but everything on it is right at hand.', undefined, 0.8),
  L('m3', 'memory', "That's the RAM: the chip's working memory. The values your program is working on live there while it runs. RAM is fast, and it's inside the chip.", undefined, 0.5),
  L('m4', 'memory', 'But when the power goes off, the bench is cleared. RAM forgets everything.', undefined, 0.6),
  L('m5', 'memory', 'The bookshelf is the flash. That is where your program is stored, and it keeps everything with the power off. When you flash a board, this is what you write to.', undefined, 0.8),
  L('m6', 'memory', "Some boards also have a big extra table next to the bench. That's the PSRAM: extra working memory. It holds much more than the RAM, but it's a step away, so it's slower. And like the bench, it's cleared when the power goes off.", undefined, 0.8),
  L('m6b', 'memory', "PSRAM stands for pseudo-static RAM. It's made from a cheaper kind of memory that has to keep refreshing itself, but it does that on its own, so to your program, it works just like ordinary RAM.", "PSRAM stands for pseudo static RAM. It's made from a cheaper kind of memory that has to keep refreshing itself. But it does that on its own, so to your program, it works just like ordinary RAM.", 0.6),
  L('m6c', 'memory', "We'll look at RAM, PSRAM and the rest of the memory in much more detail later in the course.", undefined, 0.6),
  L('m7', 'memory', 'On every ESP32-S3, the RAM is the same size: 512 kilobytes.', 'On every ESP32 S3, the RAM is the same size: five hundred and twelve kilobytes.', 1.0),
  L('m8', 'memory', 'The flash and the PSRAM are what change from one board to the next, and they are measured in megabytes. Sixteen megabytes of flash holds thirty-two times as much as the RAM.', undefined, 0.6),
  L('m9', 'memory', "That's why the RAM isn't in the name, but the flash and the PSRAM are.", undefined, 0.6),

  // ── decode ──
  L('n1', 'decode', "Now let's read the name, one piece at a time.", undefined, 1.0),
  L('n2', 'decode', 'ESP32-S3 is the chip family. So this module has an S3 inside.', 'ESP32 S3 is the chip family. So this module has an S3 inside.', 0.6),
  L('n3', 'decode', 'WROOM is the type of module. WROOM is the larger one, with room for extra memory. The small one is called MINI.', 'Wroom is the type of module. Wroom is the larger one, with room for extra memory. The small one is called mini.', 0.6),
  L('n4', 'decode', 'The 1 is the version of the module. If you see 1U instead, the U means it has a connector for an outside antenna, instead of the antenna printed on the module.', 'The one is the version of the module. If you see one U instead, the U means it has a connector for an outside antenna, instead of the antenna printed on the module.', 0.6),
  L('n5', 'decode', 'Then come the memories. N16 means sixteen megabytes of flash. The N says the flash is made for normal temperatures, up to 85 degrees. An H there means high temperatures, up to 105.', 'Then come the memories. N16 means sixteen megabytes of flash. The N says the flash is made for normal temperatures, up to eighty-five degrees. An H there means high temperatures, up to a hundred and five.', 0.8),
  L('n6', 'decode', "R8 means eight megabytes of PSRAM. If there's no R, there's no PSRAM.", 'R eight means eight megabytes of PSRAM. If there is no R, there is no PSRAM.', 0.8),
  L('n7', 'decode', 'So an N4 module has four megabytes of flash and no PSRAM, and an N8R2 has eight megabytes of flash, and two of PSRAM.', 'So an N four module has four megabytes of flash and no PSRAM. And an N eight R two has eight megabytes of flash, and two of PSRAM.', 0.6),
  L('n8', 'decode', 'The chips themselves are named the same way. Inside an R8 module sits an ESP32-S3R8: an S3 with eight megabytes of PSRAM inside the chip. The sixteen megabytes of flash is a separate chip on the module.', 'The chips themselves are named the same way. Inside an R eight module sits an ESP32 S3 R eight: an S3 with eight megabytes of PSRAM inside the chip. The sixteen megabytes of flash is a separate chip on the module.', 0.8),
  L('t1', 'decode', 'That R8 matters for your wiring, too.', 'That R eight matters for your wiring, too.', 1.0),
  L('t2', 'decode', "On an R8 module, pins 35, 36 and 37 are wired to the PSRAM inside, so your program can't use them.", 'On an R eight module, pins thirty-five, thirty-six and thirty-seven are wired to the PSRAM inside, so your program cannot use them.', 0.5),
  L('t3', 'decode', 'So if your board says R8, leave those three pins alone, and pick other pins for your LEDs and buttons.', 'So if your board says R eight, leave those three pins alone, and pick other pins for your LEDs and buttons.', 0.5),

  // ── where the datasheets are (take) ──
  L('d1', 'wHome', "So where do these names come from? From the datasheets, and they're all on Espressif's website, espressif.com.", "So where do these names come from? From the datasheets, and they're all on Espressif's website, espressif dot com.", 1.0),
  L('d2', 'wSocs', 'Point at Hardware in the menu, and click SoCs. SoC is short for system on a chip.', 'Point at Hardware in the menu, and click S o Cs. S o C is short for system on a chip.', 0.4),
  L('d3', 'wTable', "Each family has a table. Here's the ESP32-S3: one row per chip, with its RAM, its flash and its PSRAM.", "Each family has a table. Here's the ESP32 S3: one row per chip, with its RAM, its flash and its PSRAM.", 0.5),
  L('d4', 'wTable', 'Every S3 has 512 kilobytes of RAM. The S3R8 has eight megabytes of PSRAM inside, and the S3FN8 has eight megabytes of flash.', 'Every S3 has five hundred and twelve kilobytes of RAM. The S3 R eight has eight megabytes of PSRAM inside, and the S3 F N eight has eight megabytes of flash.', 0.5),
  L('d5', 'wDs', "Click the icon in the Datasheet column, and the chip's datasheet opens.", undefined, 0.4),
  L('d6a', 'wToc', 'Section one compares the chips in the series. Open it, and click Nomenclature, which means how the names work.', undefined, 0.4),
  L('d6', 'wNom', 'This figure is the key to the names. F means flash inside the chip, R means PSRAM, and the number after each one is its size in megabytes.', undefined, 0.6),
  L('d7', 'wNom', 'And under it, the comparison table lists every S3 chip, with the flash and the PSRAM inside each one.', undefined, 0.6),
  L('d8', 'wMods', 'For modules, close the datasheet, and open the Modules tab.', undefined, 0.8),
  L('d8b', 'wWroom', 'Further down is the ESP32-S3-WROOM-1. Its row lists the chips it can have inside, and the flash and PSRAM sizes it comes with.', 'Further down is the ESP32 S3 Wroom 1. Its row lists the chips it can have inside, and the flash and PSRAM sizes it comes with.', 0.6),
  L('d9a', 'wPdf', 'Click its datasheet icon. This one opens as a PDF.', undefined, 0.4),
  L('d9b', 'wTable11', 'On page three is the series comparison, with one row per module.', undefined, 0.4),
  L('d9c', 'wTable11', "And here's the N16R8: sixteen megabytes of flash, and eight megabytes of PSRAM.", "And here's the N16 R8: sixteen megabytes of flash, and eight megabytes of PSRAM.", 0.6),

  // ── which one is yours ──
  L('y1', 'lid', "So which one is on your desk? First, look at the module's metal lid. Its name is printed on it, and on mine, so is the memory code: N16R8.", "So which one is on your desk? First, look at the module's metal lid. Its name is printed on it. And on mine, so is the memory code: N16 R8.", 1.0),
  L('y2', 'lid', 'To be sure of the memory, ask the board itself.', undefined, 0.5),
  L('y3', 'yTerm', 'In VS Code, open an ESP-IDF terminal: click this icon in the status bar. Then click Maximize Panel, to give it room.', undefined, 0.5),
  L('y4', 'yCmd', 'Type python dash m esptool flash-id, and press Enter.', 'Type python, dash M, E S P tool, flash dash I D. And press Enter.', 0.4),
  L('y4b', 'yCmd', 'esptool is the program that flashes your board, and it can also ask the chip what it is.', 'E S P tool is the program that flashes your board, and it can also ask the chip what it is.', 0.5),
  L('y5', 'yAns', 'Here is the answer. The chip is an ESP32-S3, with eight megabytes of PSRAM inside it.', 'Here is the answer. The chip is an ESP32 S3, with eight megabytes of PSRAM inside it.', 0.6),
  L('y6', 'yAns', 'And the flash it found is sixteen megabytes. Sixteen and eight: this board has an N16R8.', 'And the flash it found is sixteen megabytes. Sixteen, and eight: this board has an N16 R8.', 0.6),
  L('y7', 'project', 'One thing to know, though. A new project only uses two megabytes of the flash, and none of the PSRAM, whatever your board has. That is the warning you saw in the last video.', undefined, 1.0),
  L('y8', 'project', 'How much of it your program uses is a setting in each project.', undefined, 0.5),

  // ── outro ──
  L('z1', 'outro', "So, to read a board's name: the letter after ESP32 is the family, N and a number is the flash, R and a number is the PSRAM, and the datasheet's first section explains the rest.", "So, to read a board's name: the letter after ESP32 is the family. N and a number is the flash. R and a number is the PSRAM. And the datasheet's first section explains the rest.", 1.0),
  L('z2', 'outro', 'Next up is Basic GPIO.', 'Next up is basic G P I O.', 0.8),
];

// ── cues (absolute seconds) ────────────────────────────────────────────────

const A = (scene: SceneId, t: number) => +(sceneStart(scene) + t).toFixed(2);
const W = (scene: SceneId, id: string, word: string, n = 0, plus = 0) => A(scene, w(id, word, n, plus));

export const EX = {
  // want
  listing: A('want', 0.5),
  pn: W('want', 'a1', 'says'),
  chipIcon: W('want', 'a2', 'chip'),
  memIcon: W('want', 'a2', 'memory'),
  antIcon: W('want', 'a2', 'antenna'),
  goalRead: W('want', 'a3', 'read'),
  goalFind: W('want', 'a3', 'find'),
  goalCheck: W('want', 'a3', 'check'),
  datasheet: A('want', at('a4')),
  // parts
  words: W('parts', 'p1', 'chip'),
  board: W('parts', 'p1', 'board', 1),
  usb: W('parts', 'p2', 'usb'),
  uart: W('parts', 'p2', 'small'),
  buttons: W('parts', 'p2', 'buttons'),
  pins: W('parts', 'p2', 'rows'),
  ways: A('parts', at('p2b')),
  waySerial: W('parts', 'p2b', 'some'),
  wayNative: A('parts', at('p2c')),
  noUsb: W('parts', 'p2c', 'original'),
  both: A('parts', at('p2d')),
  bothTwo: W('parts', 'p2d', 'two'),
  either: W('parts', 'p2d', 'either'),
  module: W('parts', 'p3', 'silver'),
  lid: W('parts', 'p3', 'under'),
  crystal: W('parts', 'p4', 'crystal'),
  flashChip: W('parts', 'p4', 'flash'),
  antenna: W('parts', 'p4', 'antenna'),
  chip: W('parts', 'p5', 'black'),
  soc: W('parts', 'p5', 'processor'),
  socName: W('parts', 'p5', 'system'),
  nest: A('parts', at('p6')),
  nestBoard: W('parts', 'p6', 'board'),
  // family
  family: W('family', 'f1', 'family'),
  ten: W('family', 'f1', '10'),
  esp32: A('family', at('f2')),
  letters: A('family', at('f3')),
  s: A('family', at('f4')),
  s3: W('family', 'f4', 's3'),
  c: A('family', at('f5')),
  riscv: W('family', 'f5', 'risc', 0),
  wifi6: W('family', 'f5', 'some'),
  h: A('family', at('f6')),
  p: A('family', at('f7')),
  sheets: A('family', at('f8')),
  // memory
  memIntro: A('memory', at('m1')),
  desk: A('memory', at('m2')),
  ram: W('memory', 'm3', 'ram'),
  ramFast: W('memory', 'm3', 'fast'),
  powerOff: W('memory', 'm4', 'power'),
  forgets: W('memory', 'm4', 'forgets'),
  shelf: A('memory', at('m5')),
  flashWrite: W('memory', 'm5', 'when'),
  table: A('memory', at('m6')),
  psram: W('memory', 'm6', 'p'),
  slower: W('memory', 'm6', 'slower'),
  cleared: W('memory', 'm6', 'cleared'),
  psDef: A('memory', at('m6b')),
  psRefresh: W('memory', 'm6b', 'cheaper'),
  later: A('memory', at('m6c')),
  sizes: A('memory', at('m7')),
  kb512: W('memory', 'm7', '512'),
  change: A('memory', at('m8')),
  x32: W('memory', 'm8', '32'),
  inName: A('memory', at('m9')),
  // decode
  read: A('decode', at('n1')),
  segFamily: A('decode', at('n2')),
  segWroom: A('decode', at('n3')),
  mini: W('decode', 'n3', 'mini'),
  segVer: A('decode', at('n4')),
  u: W('decode', 'n4', 'if'),
  segN: A('decode', at('n5')),
  nNormal: W('decode', 'n5', 'n', 1),
  hHigh: W('decode', 'n5', 'an'),
  segR: A('decode', at('n6')),
  noR: W('decode', 'n6', 'if'),
  n4: A('decode', at('n7')),
  n8r2: W('decode', 'n7', 'n8'),
  inside: A('decode', at('n8')),
  s3r8: W('decode', 'n8', 'inside'),
  sepFlash: W('decode', 'n8', '16'),
  trap: A('decode', at('t1')),
  pins3: W('decode', 't2', 'pins'),
  cant: W('decode', 't2', 'can'),
  fix: A('decode', at('t3')),
  // take: where
  home: A('wHome', 0),
  hw: W('wSocs', 'd2', 'hardware'),
  socsLink: W('wSocs', 'd2', 'click'),
  socDef: W('wSocs', 'd2', 's', 1),
  s3Table: A('wTable', at('d3')),
  memCols: W('wTable', 'd3', 'ram'),
  ram512: A('wTable', at('d4')),
  rowR8: W('wTable', 'd4', 's3', 1),
  rowFn8: W('wTable', 'd4', 'and'),
  dsIcon: A('wDs', at('d5')),
  toc: A('wToc', at('d6a')),
  nomen: A('wNom', at('d6')),
  nomF: W('wNom', 'd6', 'f'),
  nomR: W('wNom', 'd6', 'r', 0),
  nomSize: W('wNom', 'd6', 'number'),
  compare: A('wNom', at('d7')),
  modTab: W('wMods', 'd8', 'modules', 1),
  wroom: A('wWroom', at('d8b')),
  wroomSoc: W('wWroom', 'd8b', 'chips'),
  wroomMem: W('wWroom', 'd8b', 'flash'),
  pdfIcon: A('wPdf', at('d9a')),
  pdf: W('wPdf', 'd9a', 'this'),
  page3: A('wTable11', at('d9b')),
  n16r8: A('wTable11', at('d9c')),
  // yours
  lidIn: A('lid', at('y1')),
  lidName: W('lid', 'y1', 'name'),
  lidCode: W('lid', 'y1', 'memory'),
  ask: A('lid', at('y2')),
  termBtn: W('yTerm', 'y3', 'click'),
  maxBtn: W('yTerm', 'y3', 'maximize'),
  cmdType: W('yCmd', 'y4', 'type'),
  esptool: A('yCmd', at('y4b')),
  answer: A('yAns', at('y5')),
  ansPsram: W('yAns', 'y5', '8'),
  ansFlash: A('yAns', at('y6')),
  ansMatch: W('yAns', 'y6', 'this'),
  proj: A('project', at('y7')),
  proj2: W('project', 'y7', 'two'),
  projNone: W('project', 'y7', 'none'),
  warn: W('project', 'y7', 'that'),
  setting: A('project', at('y8')),
  // outro
  recap: A('outro', at('z1')),
  rFamily: W('outro', 'z1', 'letter'),
  rFlash: W('outro', 'z1', 'n'),
  rPsram: W('outro', 'z1', 'r', 0),
  rSheet: W('outro', 'z1', 'datasheet'),
  go: A('outro', at('z2')),
};

// ── sound (scripts/intro-audio.ts) ─────────────────────────────────────────

type Sound = { scene: SceneId; at: number; kind: 'tick' | 'thump' | 'clack' | 'buzz' | 'blip'; f?: number; amp?: number };
const S = (t: number, kind: Sound['kind'], f?: number, amp?: number): Sound => {
  let id: SceneId = SCENES[0].id;
  for (const s of SCENES) if (t >= sceneStart(s.id) - 1e-6) id = s.id;
  return { scene: id, at: +(t - sceneStart(id)).toFixed(3), kind, f, amp };
};
export const SOUND: Sound[] = [
  ...[EX.chipIcon, EX.memIcon, EX.antIcon, EX.goalRead, EX.goalFind, EX.goalCheck,
    EX.usb, EX.uart, EX.buttons, EX.pins, EX.waySerial, EX.wayNative, EX.bothTwo, EX.crystal, EX.flashChip, EX.antenna,
    EX.esp32, EX.s, EX.c, EX.h, EX.p,
    EX.segFamily, EX.segWroom, EX.segVer, EX.segN, EX.segR, EX.n4, EX.n8r2,
    EX.rFamily, EX.rFlash, EX.rPsram, EX.rSheet].map((t) => S(t, 'tick', 2400, 0.06)),
  ...[EX.socsLink, EX.dsIcon + 0.4, EX.modTab, EX.termBtn, EX.maxBtn].map((t) => S(t, 'tick', 3100, 0.05)),
  S(EX.lid, 'clack', undefined, 0.12),
  S(EX.chip, 'blip', undefined, 0.06),
  S(EX.powerOff, 'thump', undefined, 0.14),
  S(EX.x32, 'blip', undefined, 0.06),
  S(EX.cant, 'buzz', undefined, 0.06),
  S(EX.n16r8, 'blip', undefined, 0.06),
  S(EX.ansMatch, 'blip', undefined, 0.07),
  S(EX.go, 'thump', undefined, 0.3),
];
/** The music resolves on the "Next up" line. */
export const GO = { line: at('z2'), scene: 'outro' };
