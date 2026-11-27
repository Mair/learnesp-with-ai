/**
 * install-pi: the timeline. Single source of truth for picture AND sound.
 *
 * The theory (what an agent is, models, which agent) moved to ai-agents (25 Nov 2026).
 * This video is the recorded take, two takes joined (npm run install-pi:join):
 *   A (capture/takes/install-pi.ts): a tour of pi.dev, the installer in VS Code's
 *     terminal, the package catalog, the Anthropic auth extension, /login with a Claude
 *     subscription, /model, a first question;
 *   B (capture/takes/install-pi-code.ts): Pi changes main.c to print the chip's serial
 *     number, type and features; build, flash, monitor on a real ESP32-S3; the new code.
 * Two overlays (Overlay.tsx) sit on held frames: the intro map and dictation.
 *
 *   beat length = max(narration + tail, lead + take stretch ÷ maxRate)
 *
 *   node scripts/vo-plan.ts install-pi   # re-time from the voice
 *   npm run install-pi                   # soundtrack + render
 */
import take from './take.json' with { type: 'json' };

export const FPS = 30;
export const SECTION = '0-setup';
/** Position in its module (intro = 0); prefixes the files in out/<section>/. */
export const NUMBER = 4;
export const VOICE = 'chatterbox:mair';

// ── generated: VO plan (node scripts/vo-plan.ts install-pi) — do not edit by hand ──
export const VO_AT: Record<string, number> = {"i1":0.8,"i2":8.18,"v1":0.8,"w1":0.5,"w2":0.4,"w3":0.5,"w4":0.6,"w5":0.5,"w6":0.5,"w7":0.6,"w8":0.3,"w9":3.56,"w10":0.4,"v2":0.6,"v2b":7.06,"v2c":10.88,"v3":0.4,"v4b":0.4,"v5":0.4,"v6":0.3,"v7":0.3,"v7b":2.52,"v8":0.4,"v8b":4.06,"v10":0.3,"v11":9.42,"v12":0.4,"v13":0.4,"v14":0.3,"x1a":0.8,"x1b":0.3,"x2":0.4,"x3":0.4,"x4":0.4,"x5":0.4,"v15b":0.5,"v16":0.4,"v17":0.5,"v18":0.4,"v19":3.7,"v20":9.02,"v21":0.5,"v22":0.3,"v23":0.3,"v23b":3.26,"v24":0.3,"v25":0.3,"v26":0.4,"v27":9.74,"v28":0.3,"v29":0.5,"v30":6.5,"v31":17,"v32":0.6,"v33":0.3,"v34":0.4,"v35":0.4,"v36":0.6,"v36b":4.64,"v37":0.3,"d1":1,"d2":9.26,"d3":15.84,"d4":26.58,"d5":29.96,"c0":1,"c1":7.4,"c1b":15.92,"c2":0.4,"c3":0.4,"c3b":3.2,"c3c":9.48,"c4":0.6,"c5":0.4,"c6":0.4,"c6b":0.3,"c7":0.5,"c7b":4.02,"c7c":7.46,"c7d":15.74,"c7e":21.84,"c9":0.8,"k1":0.5,"k2":5.7,"k3":11.76,"k4":19.24,"k5":0.5,"z1":0.8};
export const SCENE_DUR: Record<string, number> = {"intro":18.64,"vsc":6.22,"site":4.92,"hero":8.24,"menu":9.58,"why":9.38,"prov":11.46,"prims":9.2,"top":3.18,"tabs":6.62,"curl":3.26,"term":16.3,"max":5.4,"cmd":3.82,"win":4.62,"node":8.94,"nodeY":6.56,"action":6.84,"path":13.56,"start":7.64,"exit":6.52,"term2":4.12,"web2":11.34,"pkgLink":3.82,"pkgs":8.16,"filter":5.28,"results":6.8,"pkgPage":4.82,"ext":4.36,"extDone":10.16,"piStart":3.98,"tour":13.24,"login":5.7,"method":3.74,"prov2":5.88,"browser":2.14,"web":6.36,"authPage":11.28,"authOk":6.18,"loggedIn":22.74,"modelCmd":4.9,"models":4.18,"pick":4.78,"modelSet":5.58,"prompt":6.4,"answer":11.6,"dict":40.04,"code":26.08,"working":6.8,"summary":18.84,"build":6.02,"flash":3.14,"max2":4.18,"mon":2.48,"output":31.6,"editor":5.72,"walk":28.56,"walk2":8.72,"outro":10.5};
export const VO_WORDS: Record<string, [string, number][]> = {
  i1: [["In",0],["the",0.24],["last",0.36],["video,",0.56],["you",1.32],["saw",1.44],["what",1.66],["an",1.82],["AI",1.98],["agent",2.3],["is",2.64],["and",3.02],["why",3.24],["I",3.42],["use",3.62],["Pi.",3.94],["Now",4.8],["let's",5],["install",5.32],["it",5.58],["and",5.8],["put",6.16],["it",6.34],["to",6.48],["work.",6.58]],
  i2: [["First",0],["we'll",0.44],["look",1],["around",1.14],["Pi's",1.48],["website.",1.9],["Then",2.82],["you'll",3.06],["install",3.26],["Pi,",3.58],["add",4.42],["one",4.56],["extension,",4.74],["sign",5.98],["in,",6.14],["ask",6.84],["Pi",7.14],["a",7.4],["question",7.6],["and",7.92],["have",8.48],["it",8.64],["change",8.8],["your",9.14],["code.",9.32]],
  v1: [["I'm",0],["back",0.3],["in",0.44],["VS",0.62],["Code",0.86],["with",1.18],["the",1.64],["Hello",1.84],["World",2.06],["project",2.28],["you",2.76],["created",3.14],["in",3.58],["the",3.86],["first",3.98],["project",4.26],["video.",4.68]],
  w1: [["Before",0],["installing",0.36],["anything,",0.84],["let's",1.68],["look",1.84],["around",1.96],["Pi's",2.24],["website,",2.68],["pi",3.44],[".dev.",3.58]],
  w2: [["The",0],["headline",0.24],["says",0.52],["there",1.04],["are",1.54],["many",1.8],["agent",2.06],["harnesses,",2.52],["but",3.26],["this",3.48],["one",3.66],["is",3.82],["yours.",4.06],["Harness",4.86],["is",5.04],["just",5.26],["another",5.44],["name",5.9],["for",6.26],["an",6.5],["agent",6.62],["like",6.92],["Pi.",7.14]],
  w3: [["Along",0],["the",0.36],["top",0.56],["is",0.76],["the",0.94],["menu.",1.14],["It",1.92],["has",2.16],["the",2.34],["documentation,",2.56],["the",3.72],["list",3.92],["of",4.16],["models",4.36],["Pi",4.68],["can",4.96],["use,",5.2],["and",5.84],["the",6.04],["packages,",6.18],["which",6.94],["is",7.2],["where",7.34],["the",7.54],["extensions",7.68],["are.",8.12]],
  w4: [["Further",0],["down,",0.26],["the",0.9],["part",0.94],["called",1.18],["y",1.52],["pi",1.8],["says",2.04],["that",2.66],["pi",2.86],["is",3.14],["kept",3.36],["small",3.56],["on",3.94],["purpose.",4.16],["You",5.1],["adapt",5.2],["pi",5.52],["to",5.86],["the",6.06],["way",6.18],["you",6.32],["work",6.5],["and",6.78],["not",7.26],["the",7.44],["other",7.6],["way",7.76],["around.",7.94]],
  w5: [["This",0],["part",0.16],["you",0.46],["saw",0.6],["in",0.86],["the",0.98],["last",1.08],["video,",1.32],["Pi",2.12],["works",2.28],["with",2.66],["more",3],["than",3.16],["15",3.34],["providers",3.88],["and",4.46],["hundreds",4.94],["of",5.36],["models.",5.62],["A",6.54],["provider",6.66],["is",7],["a",7.2],["company",7.4],["or",7.72],["a",8.08],["service",8.32],["that",8.6],["lets",9.04],["you",9.32],["use",9.5],["its",9.82],["models.",10.08]],
  w6: [["And",0],["here",0.24],["it",0.5],["says",0.9],["that",1.08],["the",1.28],["features",1.44],["other",1.78],["agents",2.12],["build",2.46],["in,",2.74],["you",3.24],["can",3.42],["add",3.62],["to",3.82],["Pi",3.96],["yourself",4.18],["with",4.58],["an",4.86],["extension,",4.98],["or",5.72],["install",5.9],["a",6.26],["package",6.46],["that",6.74],["someone",7.14],["else",7.42],["has",7.62],["made.",7.8]],
  w7: [["Back",0],["at",0.2],["the",0.34],["top",0.46],["is",0.62],["the",0.8],["command",0.96],["that",1.26],["installs",1.44],["Pi.",1.82]],
  w8: [["The",0],["curl",0.28],["tab",0.48],["has",0.78],["the",1.06],["command",1.22],["for",1.54],["Linux",1.78],["and",2.1],["a",2.54],["Mac.",2.72]],
  w9: [["On",0],["Windows,",0.18],["click",0.82],["PowerShell",0.98],["to",1.46],["see",1.74],["the",1.88],["Windows",2.02],["command.",2.3]],
  w10: [["I'm",0],["on",0.26],["Linux,",0.38],["so",1.3],["I'll",1.4],["use",1.56],["the",1.72],["curl",1.88],["one.",2.12]],
  v2: [["Back",0],["in",0.2],["VS",0.38],["Code,",0.6],["open",1.18],["a",1.44],["terminal,",1.66],["press",2.34],["Ctrl",2.66],["and",3.1],["the",3.44],["backtick",3.62],["key,",4],["which",4.52],["is",4.76],["just",4.96],["below",5.2],["escape.",5.62]],
  v2b: [["You",0],["can",0.12],["also",0.26],["choose",0.5],["Terminal,",0.94],["New",1.88],["Terminal",2.08],["from",2.5],["the",2.98],["menu.",3.2]],
  v2c: [["A",0],["terminal",0.32],["is",0.66],["a",0.94],["window",1.12],["where",1.4],["you",1.7],["type",1.82],["commands,",2.08],["and",2.92],["the",3.22],["computer",3.32],["types",3.68],["its",4.02],["answers",4.2],["back.",4.52]],
  v3: [["To",0],["give",0.12],["it",0.26],["more",0.38],["room,",0.56],["click",1],["the",1.4],["maximize",1.64],["panel",2.04],["button",2.48],["at",2.82],["the",3.28],["top",3.44],["right",3.64],["of",3.88],["the",4.04],["panel.",4.18]],
  v4b: [["On",0],["Linux",0.18],["or",0.5],["a",0.72],["Mac,",0.88],["type",1.36],["the",1.64],["curl",1.84],["command",2.04],["from",2.32],["the",2.62],["website.",2.76]],
  v5: [["On",0],["Windows,",0.18],["take",1.02],["the",1.14],["PowerShell",1.32],["command",1.66],["instead,",2.06],["then",2.96],["press",3.06],["Enter.",3.34]],
  v6: [["Pi",0],["runs",0.26],["on",0.58],["Node",0.82],[".js,",1.04],["a",1.86],["program",2.04],["that",2.44],["runs",2.66],["apps",2.94],["written",3.26],["in",3.56],["JavaScript.",3.82],["This",4.76],["computer",4.9],["doesn't",5.3],["have",5.64],["it",5.8],["yet,",5.92],["so",6.48],["the",6.66],["installer",6.84],["offers",7.26],["to",7.58],["install",7.82],["it.",8.16]],
  v7: [["Type",0],["y",0.36],["and",0.74],["press",1.24],["enter.",1.46]],
  v7b: [["If",0],["you",0.16],["already",0.32],["have",0.7],["node",0.94],["JS,",1.28],["you",2.5],["won't",2.74],["see",2.98],["this",3.1],["question.",3.28]],
  v8: [["Next,",0],["it",0.56],["shows",0.62],["where",0.92],["pi",1.16],["will",1.44],["go,",1.64],["and",2.26],["asks",2.5],["what",2.72],["to",2.92],["do.",3.1]],
  v8b: [["Press",0],["Y",0.36],["to",1],["install",1.34],["Pi.",1.84]],
  v10: [["Once",0],["Pi",0.3],["is",0.58],["installed,",0.86],["the",1.82],["installer",1.92],["asks",2.32],["to",2.78],["add",3.06],["Pi's",3.32],["folder",3.82],["to",4.06],["your",4.3],["path.",4.48],["The",5.44],["path",5.64],["is",5.92],["the",6.16],["list",6.36],["of",6.54],["folders",6.74],["your",7.04],["terminal",7.28],["looks",7.66],["in",7.96],["for",8.18],["commands.",8.36]],
  v11: [["Type",0],["y,",0.2],["so",1.04],["that",1.24],["typing",1.38],["pi",1.7],["works",1.98],["in",2.34],["every",2.56],["new",2.82],["terminal.",3.12]],
  v12: [["Then",0],["it",0.22],["offers",0.5],["to",0.78],["start",1.06],["pi.",1.38],["This",2.38],["time",2.62],["type",2.9],["the",3.2],["letter",3.36],["N,",3.56],["because",4.66],["there's",4.94],["one",5.2],["more",5.34],["thing",5.52],["to",5.78],["add",5.98],["first.",6.2]],
  v13: [["This",0],["terminal",0.18],["was",0.54],["open",0.74],["before",1.1],["Pi",1.44],["went",1.74],["on",1.98],["the",2.16],["path,",2.3],["so",3],["close",3.1],["this",3.54],["terminal.",3.84],["Type",4.88],["exit.",5.12]],
  v14: [["Then",0],["press",0.18],["CTRL",0.5],["and",0.9],["backtick",1.34],["again",1.74],["to",2.08],["open",2.46],["a",2.72],["new",2.86],["one.",3.02]],
  x1a: [["Out",0],["of",0.3],["the",0.44],["box,",0.5],["Pi",1.24],["signs",1.38],["into",1.76],["Claude",2.02],["with",2.34],["an",2.66],["API",2.9],["key.",3.42],["To",4.38],["use",4.54],["a",4.82],["Claude",4.98],["subscription",5.24],["instead,",5.72],["you",6.5],["add",6.58],["an",6.82],["extension.",6.96],["So",7.88],["let's",8.04],["see",8.68],["where",8.84],["extensions",9.02],["come",9.56],["from.",9.88]],
  x1b: [["Back",0],["on",0.2],["pi",0.36],[".dev,",0.62],["click",1.56],["Packages",1.72],["in",2.24],["the",2.78],["menu.",2.9]],
  x2: [["This",0],["page",0.18],["lists",0.54],["the",0.78],["packages",1],["people",1.32],["have",1.66],["shared.",1.86],["A",2.94],["package",2.98],["is",3.24],["how",3.42],["an",3.72],["extension",4.02],["is",4.44],["shared",4.7],["and",5.04],["there",5.5],["are",5.62],["more",5.76],["than",5.94],["5",6.24],[",000",6.52],["of",6.96],["them.",7.1]],
  x3: [["To",0],["find",0.26],["the",0.5],["one",0.62],["I",0.74],["use",0.9],["type",1.18],["AnthropicAuth",1.46],["in",2.52],["the",3.02],["filter",3.16],["and",3.44],["press",3.86],["Enter.",4.14]],
  x4: [["A",0],["few",0.24],["packages",0.38],["do",0.86],["this",1.12],["job.",1.34],["The",2.08],["one",2.18],["I",2.34],["use",2.6],["is",2.96],["Pyanthropic",3.32],["Orth",4.5],["by",4.72],["Got",5.24],["Genes.",5.42]],
  x5: [["Its",0],["page",0.28],["says",0.56],["what",0.84],["it",1.02],["does",1.18],["and",1.44],["it",1.96],["shows",2.12],["the",2.36],["command",2.6],["that",2.98],["installs",3.22],["it.",3.6]],
  v15b: [["Back",0],["in",0.2],["the",0.34],["terminal,",0.5],["type",0.98],["i",1.18],["install",1.54],["and",2.14],["then",2.6],["the",2.72],["package",2.9],["name.",3.14]],
  v16: [["An",0],["extension",0.24],["runs",0.68],["code",1.06],["on",1.36],["your",1.52],["computer,",1.68],["so",2.26],["only",2.3],["install",2.72],["ones",3.16],["you",3.48],["trust.",3.64],["This",4.62],["one",4.78],["is",4.92],["open",5.08],["source,",5.32],["which",6.14],["means",6.22],["its",6.44],["code",6.6],["is",6.84],["public,",6.98],["so",7.66],["anyone",7.82],["can",8.12],["check",8.38],["what",8.58],["it",8.76],["does.",8.9]],
  v17: [["Now",0],["start",0.26],["Pi.",0.64],["Type",1.66],["Pi",1.88],["and",2.26],["press",2.52],["Enter.",2.82]],
  v18: [["This",0],["is",0.16],["Pi.",0.32],["Near",1.08],["the",1.24],["top",1.4],["it",1.62],["lists",1.72],["the",1.94],["extension",2.08],["it",2.5],["loaded.",2.66]],
  v19: [["At",0],["the",0.24],["bottom",0.38],["is",0.58],["the",0.8],["box",0.98],["where",1.14],["you",1.34],["type,",1.44],["and",2.12],["under",2.18],["it",2.4],["is",2.56],["the",2.72],["folder",2.88],["Pi",3.06],["works",3.38],["in,",3.66],["which",4.12],["is",4.28],["your",4.42],["project.",4.56]],
  v20: [["The",0],["warning",0.14],["in",0.36],["yellow",0.56],["says",0.78],["there",1.1],["are",1.3],["no",1.42],["models",1.58],["yet,",1.96],["because",2.66],["you",2.78],["haven't",2.9],["signed",3.2],["in.",3.36]],
  v21: [["Commands",0],["for",0.4],["Pi",0.58],["itself",0.82],["start",1.2],["with",1.6],["a",1.8],["slash.",1.94],["Type",2.88],["\"/login\",",3.06],["and",3.86],["press",4.26],["Enter.",4.5]],
  v22: [["Choose",0],["sign",0.36],["in",0.66],["with",0.86],["an",1.04],["account.",1.16],["That's",1.9],["the",2.12],["one",2.2],["for",2.34],["a",2.54],["subscription.",2.68]],
  v23: [["Then,",0],["Pi",0.58],["lists",0.68],["the",1.06],["providers",1.3],["you",1.68],["can",1.92],["sign",2.1],["into.",2.3]],
  v23b: [["Type",0],["Anthropic",0.22],["and",0.94],["press",1.46],["Enter.",1.78]],
  v24: [["Choose",0],["Browser",0.5],["Login.",1.18]],
  v25: [["Pie",0],["opens",0.3],["the",0.78],["Claude",0.98],["website",1.24],["in",1.7],["your",1.98],["browser.",2.1],["If",2.98],["you",3.04],["aren't",3.2],["signed",3.42],["in",3.7],["to",3.88],["Claude",4],["there",4.28],["yet,",4.46],["sign",5.14],["in",5.28],["first.",5.54]],
  v26: [["The",0],["page",0.14],["asks",0.36],["whether",0.72],["Claude",1.06],["Code",1.6],["may",1.86],["connect",2.08],["to",2.38],["your",2.52],["account.",2.64],["Pi",3.64],["signs",3.78],["in",4.06],["the",4.24],["same",4.38],["way",4.56],["as",4.78],["Claude",4.88],["Code,",5.18],["which",5.8],["is",6.02],["the",6.14],["agent",6.32],["made",6.6],["by",6.86],["Anthropic.",7.08],["So",8.02],["that's",8.14],["the",8.4],["name",8.5],["you",8.66],["see.",8.82]],
  v27: [["Click",0],["Authorize.",0.22]],
  v28: [["The",0],["page",0.18],["says,",0.46],["authentication",1.02],["successful,",1.5],["so",2.8],["you",2.96],["can",3.16],["close",3.32],["it",3.66],["and",3.86],["go",4.2],["back",4.34],["to",4.54],["VS",4.74],["Code.",5.04]],
  v29: [["Back",0],["in",0.22],["Pi,",0.42],["it",1.18],["says",1.3],["you",1.58],["are",1.82],["lobbed",1.94],["in,",2.34],["and",2.94],["it",2.98],["has",3.06],["picked",3.22],["Opus",3.44],["5",3.9],[".5",4.2],["for",4.9],["you.",5.18]],
  v30: [["Under",0],["that",0.34],["is",0.62],["a",0.8],["second",0.96],["warning.",1.26],["When",2.1],["you",2.36],["use",2.5],["your",2.78],["subscription",2.98],["in",3.46],["an",3.84],["app",4.02],["that",4.2],["isn't",4.4],["made",4.68],["by",4.9],["Anthropic,",5.06],["the",5.88],["usage",6.02],["can",6.34],["be",6.64],["billed",6.78],["as",7.06],["extra",7.32],["usage",7.74],["instead",8.24],["of",8.78],["coming",8.98],["out",9.18],["of",9.44],["your",9.6],["plan.",9.72]],
  v31: [["So",0],["after",0.24],["your",0.46],["first",0.62],["session,",0.82],["open",1.64],["your",1.84],["usage",2.02],["page",2.3],["on",2.62],["the",2.8],["Claude",2.92],["website",3.18],["and",3.58],["check",4.2],["what",4.4],["it",4.54],["shows.",4.68]],
  v32: [["To",0],["choose",0.12],["a",0.42],["model",0.56],["yourself,",0.76],["type",1.76],["\"/model\",",1.96],["and",3.1],["press",3.34],["Enter.",3.6]],
  v33: [["The",0],["list",0.26],["shows",0.48],["every",0.84],["model",1.2],["you",1.5],["can",1.64],["use,",1.8],["older",2.38],["versions",2.62],["included.",3]],
  v34: [["Type",0],["Opus",0.22],["5",0.68],["-5",1.1],["to",1.56],["find",1.8],["the",2.08],["one",2.24],["you",2.38],["want",2.54],["and",2.82],["press",3.26],["Enter.",3.52]],
  v35: [["The",0],["bottom",0.14],["right",0.36],["corner",0.64],["shows",1.04],["Opus",1.4],["55.",1.84],["That",2.86],["is",3.12],["the",3.3],["model",3.44],["Pi",3.7],["is",4.02],["using.",4.26]],
  v36: [["Let's",0],["check",0.38],["that",0.54],["it",0.68],["works",0.78],["by",1.1],["asking",1.34],["PAI",1.74],["a",2.04],["question",2.18],["about",2.52],["your",3.14],["project.",3.34]],
  v36b: [["What",0],["does",0.22],["this",0.38],["project",0.54],["do?",0.88]],
  v37: [["Pi",0],["runs",0.24],["a",0.46],["command",0.62],["that",0.9],["lists",1.12],["your",1.4],["files",1.6],["and",1.94],["reads",2.14],["main",2.38],[".c",2.66],["and",3.16],["then",3.64],["it",3.78],["answers.",3.92],["This",4.88],["is",5.02],["a",5.14],["basic",5.3],["ESP",5.7],["-IDF",6.6],["project",7.48],["that",7.9],["prints",8.32],["hello",8.68],["world",9.2],["once",9.54],["when",9.98],["it",10.3],["starts.",10.4]],
  d1: [["So",0],["far,",0.24],["I've",0.98],["typed",1.16],["every",1.38],["prompt,",1.74],["but",2.5],["you",2.78],["don't",2.9],["have",3.1],["to",3.2],["type",3.4],["them.",3.56],["You",4.12],["can",4.2],["say",4.36],["them",4.52],["out",4.68],["loud,",4.8],["and",5.54],["dictation",5.62],["software",6.14],["types",6.54],["them",7],["for",7.22],["you.",7.5]],
  d2: [["There",0],["are",0.14],["lots",0.26],["of",0.42],["ways",0.58],["to",0.8],["get",0.98],["dictation",1.12],["working",1.68],["and",2.04],["the",2.72],["best",2.86],["one",3.06],["depends",3.28],["on",3.6],["the",3.84],["operating",3.98],["system",4.4],["on",4.88],["your",5.42],["computer.",5.64]],
  d3: [["On",0],["my",0.28],["Linux",0.5],["machine,",0.78],["I",1.62],["use",1.64],["VoxType",1.94],["with",2.5],["a",2.92],["speech",3.06],["model",3.3],["called",3.66],["Parakeet.",4.06],["It's",5.34],["an",5.64],["AI",5.76],["that",6.08],["turns",6.36],["your",6.68],["speech",6.88],["into",7.24],["text",7.62],["and",8.1],["it",8.8],["runs",8.96],["on",9.22],["your",9.48],["own",9.64],["computer.",9.86]],
  d4: [["But",0],["there",0.24],["are",0.4],["lots",0.52],["of",0.68],["different",0.86],["options",1.06],["for",1.44],["every",1.88],["operating",2.14],["system.",2.5]],
  d5: [["An",0],["easy",0.24],["way",0.48],["to",0.64],["find",0.78],["one",1],["is",1.24],["to",1.62],["ask",1.76],["Pi.",2.06],["Type",2.98],["something",3.16],["like,",3.5],["what",4.26],["free",4.32],["dictation",4.64],["software",5.26],["will",5.68],["work",5.92],["best",6.14],["on",6.44],["my",6.7],["machine?",6.86],["Then",7.82],["follow",7.96],["its",8.28],["instructions.",8.54]],
  c0: [["Now",0],["let's",0.3],["have",0.56],["Pi",0.72],["change",0.92],["the",1.26],["code.",1.44],["Hello",2.3],["world",2.54],["is",2.96],["a",3.14],["bit",3.22],["plain,",3.34],["so",4.24],["let's",4.36],["have",4.58],["the",4.72],["chip",4.84],["tell",5.08],["us",5.3],["about",5.46],["itself.",5.66]],
  c1: [["Let's",0.04],["ask",0.52],["pi",0.84],["to",1.12],["print",1.4],["a",1.58],["chip's",1.68],["serial",2.2],["number,",2.42],["its",3.1],["type,",3.26],["and",3.82],["what",4.06],["it",4.18],["can",4.28],["do.",4.44],["You",5.54],["type",5.66],["what",5.9],["you",6.06],["want",6.18],["in",6.4],["plain",6.56],["words,",6.78],["like",7.28],["this.",7.62]],
  c1b: [["Update",0.08],["main",0.52],[".c",0.88],["so",1.56],["it",2.12],["also",2.24],["prints",2.5],["the",2.86],["chip's",3.06],["unique",3.46],["serial",3.76],["number,",4.24],["the",4.64],["type",4.74],["of",4.96],["chip",5.1],["it",5.26],["is,",5.38],["and",5.82],["its",6.04],["capabilities.",6.2],["Don't",7.76],["build",8],["it,",8.16],["I'll",8.4],["build",8.62],["and",8.8],["flash",8.96],["it",9.2],["myself.",9.36]],
  c2: [["Pi",0],["looks",0.24],["up",0.46],["the",0.74],["ESP",1.1],["-IDF",1.88],["functions",2.82],["it",3.14],["needs",3.32],["and",3.64],["then",4.06],["it",4.14],["writes",4.26],["the",4.52],["new",4.72],["main",5.12],[".c",5.44]],
  c3: [["When",0],["it's",0.18],["done,",0.38],["Pi",1.12],["tells",1.2],["you",1.52],["what",1.68],["it",1.8],["changed.",1.96]],
  c3b: [["The",0],["serial",0.16],["number",0.42],["is",0.68],["the",0.84],["chip's",0.98],["MAC",1.78],["address.",1.98],["It's",3.2],["set",3.4],["at",3.48],["the",3.6],["factory",3.74],["and",4.1],["it's",4.64],["different",4.88],["on",5.14],["every",5.34],["chip.",5.56]],
  c3c: [["Pi",0],["also",0.24],["changed",0.62],["the",0.98],["CMakeLists",1.2],["file",1.92],["in",2.22],["the",2.46],["main",2.6],["folder,",2.82],["so",3.46],["that",3.88],["the",4.08],["build",4.24],["knows",4.46],["which",4.76],["parts",5.06],["of",5.52],["ESP",5.84],["-IDF",6.56],["the",7.46],["new",7.86],["code",8.06],["uses.",8.38]],
  c4: [["Let's",0],["try",0.36],["it",0.5],["on",0.62],["the",0.7],["board.",0.84],["As",1.62],["in",1.76],["the",1.86],["first",1.98],["project",2.26],["video,",2.66],["click",3.36],["the",3.46],["wrench",3.68],["icon",3.88],["to",4.28],["build",4.58],["it.",4.8]],
  c5: [["Then",0],["click",0.16],["the",0.46],["lightning",0.68],["icon",0.94],["to",1.42],["flash",1.8],["it.",2.12]],
  c6: [["This",0],["time",0.22],["the",0.46],["output",0.7],["is",1.08],["longer,",1.28],["so",1.96],["click",2],["Maximize",2.26],["Panel",2.86],["first.",3.1]],
  c6b: [["Then",0],["click",0.26],["the",0.62],["monitor",1.06],["icon.",1.38]],
  c7: [["After",0],["Hello",0.48],["World,",0.76],["the",1.58],["board",1.66],["prints",1.86],["four",2.18],["new",2.5],["lines.",2.72]],
  c7b: [["First,",0],["the",0.82],["serial",0.9],["number,",1.18],["which",1.92],["is",2.18],["the",2.32],["MAC",2.52],["address.",2.68]],
  c7c: [["Then",0],["the",0.18],["chip.",0.3],["It",0.94],["is",1.02],["an",1.18],["ESP32S3,",1.3],["revision",3.36],["0",3.76],[".1,",4.08],["with",4.86],["two",5.1],["cores,",5.4],["which",6.1],["are",6.2],["the",6.32],["parts",6.4],["of",6.62],["the",6.76],["chip",6.9],["that",7.06],["run",7.24],["code.",7.44]],
  c7d: [["Then,",0],["what",0.44],["it",0.46],["can",0.58],["do,",0.78],["Wi",1.28],["-Fi",1.44],["and",1.76],["BLE,",2.12],["which",3.46],["is",3.48],["short",3.62],["for",3.88],["Bluetooth",4.14],["Low",4.68],["Energy.",5.22]],
  c7e: [["The",0],["last",0.16],["line",0.38],["is",0.74],["the",0.94],["flash",1.12],["memory",1.4],["the",1.72],["project",1.9],["is",2.18],["set",2.38],["up",2.54],["to",2.7],["use,",2.9],["2",3.56],["megabytes.",3.72],["This",4.82],["board",5.06],["really",5.38],["has",5.68],["16,",5.9],["and",6.58],["that",6.94],["is",7.1],["what",7.24],["the",7.38],["yellow",7.58],["warning",7.84],["above",8.18],["it",8.48],["says.",8.68]],
  c9: [["So",0],["how",0.26],["does",0.52],["the",0.8],["code",0.98],["do",1.24],["it?",1.48],["Close",2.18],["the",2.3],["monitor",2.48],["and",2.8],["open",3.3],["main",3.64],[".c",3.9]],
  k1: [["The",0],["new",0.14],["include",0.34],["lines",0.62],["bring",1.02],["in",1.52],["the",1.66],["parts",1.78],["of",2.1],["ESP",2.38],["-IDF",2.96],["that",3.74],["the",4.02],["code",4.14],["uses.",4.38]],
  k2: [["This",0],["new",0.2],["function",0.38],["turns",0.76],["the",1.18],["model",1.38],["number",1.64],["of",1.92],["the",2.1],["chip",2.24],["into",2.5],["a",3.02],["name,",3.2],["like",3.76],["ESP32",3.88],["-S3.",5]],
  k3: [["In",0],["AppMain,",0.26],["this",1.04],["call",1.18],["reads",1.46],["the",1.82],["MAC",2.02],["address",2.24],["into",2.54],["6",2.86],["bytes,",3.18],["and",4.04],["printf",4.08],["prints",4.56],["them,",5.26],["with",5.94],["colons",6.16],["in",6.64],["between.",6.82]],
  k4: [["ESP",0],["chip",0.52],["info",1.14],["fills",1.5],["in",1.84],["info,",2],["with",2.64],["the",2.92],["model",3.06],["of",3.28],["the",3.44],["chip,",3.56],["its",4.12],["revision",4.26],["and",4.64],["its",5.18],["number",5.34],["of",5.58],["cores.",5.74],["And",6.88],["printf",7.02],["prints",7.38],["those",8.06],["too.",8.32]],
  k5: [["Further",0],["down,",0.3],["each",0.96],["of",1.12],["these",1.26],["lines",1.46],["checks",1.78],["one",2.14],["thing",2.4],["the",2.66],["chip",2.82],["can",2.98],["do,",3.2],["like",3.74],["Wi",3.84],["-Fi",4.12],["or",4.4],["BLE,",4.68],["and",5.68],["adds",5.88],["its",6.14],["name",6.32],["to",6.56],["the",6.76],["Features",6.98],["line.",7.22]],
  z1: [["That's",0],["Pi",0.38],["installed,",0.58],["signed",1.52],["in",1.72],["and",1.98],["changing",2.22],["your",2.56],["code",2.76],["for",3.02],["you.",3.22],["Next",4],["up",4.14],["is",4.4],["ESP32",5.2],["chips",5.72],["and",6.1],["boards.",6.34]],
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
export const TAKE_SRC = 'install-pi/take.mp4';
/** TIMELINE_LENIENT=1 (Node only): missing take events read as t = 0, so vo-plan can voice the
 *  script before the take exists. Never set for a render. */
const LENIENT = typeof process !== 'undefined' && !!process.env?.TIMELINE_LENIENT;
export function ev(id: string): Ev {
  const e = EVENTS.find((x) => x.id === id) ?? (LENIENT ? { t: 0, id } : undefined);
  if (!e) throw new Error(`take.json has no event "${id}" (re-record: npm run install-pi:take)`);
  return e;
}
/** Does the take have event `id`? (optional marks: an editor line that may not exist) */
export const has = (id: string) => EVENTS.some((x) => x.id === id);
export const tk = (id: string) => (id === 'BEGIN' ? 0 : id === 'END' ? take.duration - 0.05 : ev(id).t);
export const box = (id: string) => ev(id).box as Box;

// ── beats ──────────────────────────────────────────────────────────────────

/** `lead`: scene-relative time the stretch starts playing (holds its first frame until then). */
type Clip = { from: string; to: string; maxRate?: number; lead?: number };
/** Lead that lands take event `click` (played at 1×) on scene time `word`. */
const land = (word: number, from: string, click: string) => +(word - (tk(click) - tk(from))).toFixed(2);
const HOLD: Clip = { from: 'begin', to: 'begin' };
const hold = (id: string): Clip => ({ from: id, to: id });
/** Beats with a graphic overlay (Overlay.tsx) over the held frame. */
export const OVERLAY = { intro: 'intro', dict: 'dict' } as const;
const BEATS: { id: string; clip: Clip }[] = [
  { id: 'intro', clip: HOLD },
  { id: 'vsc', clip: HOLD },
  // ── pi.dev: a short tour, then the install command ──
  // web1-start → site: the browser starting (dead time), sped up
  { id: 'site', clip: { from: 'begin', to: 'site', lead: w('w1', 'website', 0, -0.3), maxRate: 5 } },
  { id: 'hero', clip: hold('site') },
  { id: 'menu', clip: { from: 'site', to: 'site-why-scroll' } },
  { id: 'why', clip: { from: 'site-why-scroll', to: 'site-why', lead: w('w4', 'further', 0, -0.2) } },
  { id: 'prov', clip: { from: 'site-providers-scroll', to: 'site-providers', lead: 0.2 } },
  { id: 'prims', clip: { from: 'site-prims-scroll', to: 'site-prims', lead: 0.2 } },
  { id: 'top', clip: { from: 'site-top', to: 'install-box', lead: w('w7', 'back', 0, -0.2), maxRate: 1.5 } },
  { id: 'tabs', clip: { from: 'install-box', to: 'ps-shown', lead: land(w('w9', 'click'), 'install-box', 'ps-click') } },
  { id: 'curl', clip: { from: 'ps-shown', to: 'curl-shown', lead: land(w('w10', 'curl'), 'ps-shown', 'curl-click') } },
  // the browser closing, VS Code coming back: sped up, no line
  { id: 'leave', clip: { from: 'curl-shown', to: 'back-vsc', maxRate: 4 } },
  // ── Step 1 · Install Pi ──
  { id: 'term', clip: { from: 'back-vsc', to: 'term-open', lead: land(w('v2', 'ctrl'), 'back-vsc', 'term-key') } },
  // the panel's resize animation (with VS Code's size overlay) is cut: max-click → maxed
  { id: 'max', clip: { from: 'term-open', to: 'max-click', lead: land(w('v3', 'button'), 'term-open', 'max-click') } },
  { id: 'cmd', clip: { from: 'maxed', to: 'cmd-typed', lead: w('v4b', 'type', 0, -0.1) } },
  { id: 'win', clip: { from: 'cmd-typed', to: 'cmd-enter', lead: land(end('v5') - 0.1, 'cmd-typed', 'cmd-enter') } },
  { id: 'node', clip: { from: 'cmd-enter', to: 'node-ask', maxRate: 2 } },
  { id: 'nodeY', clip: { from: 'node-ask', to: 'node-done', lead: land(w('v7', 'type'), 'node-ask', 'node-y'), maxRate: 3 } },
  { id: 'action', clip: { from: 'node-done', to: 'action-y', lead: land(w('v8b', 'press'), 'node-done', 'action-y') } },
  { id: 'install', clip: { from: 'action-y', to: 'path-ask', maxRate: 3 } },
  { id: 'path', clip: { from: 'path-ask', to: 'path-y', lead: land(w('v11', 'type'), 'path-ask', 'path-y') } },
  { id: 'start', clip: { from: 'path-y', to: 'start-n', lead: land(w('v12', 'type'), 'path-y', 'start-n') } },
  { id: 'exit', clip: { from: 'start-n', to: 'exit-enter', lead: land(w('v13', 'type'), 'start-n', 'exit-typing') } },
  { id: 'term2', clip: { from: 'exit-enter', to: 'term2', lead: land(w('v14', 'ctrl'), 'exit-enter', 'term2-key') } },
  // ── Step 2 · Add the extension: where extensions come from (pi.dev/packages) ──
  { id: 'web2', clip: { from: 'web2-start', to: 'pkg-link', maxRate: 3 } },
  { id: 'pkgLink', clip: { from: 'pkg-link', to: 'pkgs', lead: land(w('x1b', 'click'), 'pkg-link', 'pkg-click') } },
  { id: 'pkgs', clip: { from: 'pkgs', to: 'pkgs-all' } },
  { id: 'filter', clip: { from: 'pkgs-all', to: 'results', lead: land(w('x3', 'type'), 'pkgs-all', 'filter-typing') } },
  { id: 'results', clip: { from: 'results', to: 'result-click' } },
  { id: 'pkgPage', clip: { from: 'result-click', to: 'pkg-cmd' } },
  { id: 'leave2', clip: { from: 'pkg-cmd', to: 'back-vsc2', maxRate: 4 } },
  { id: 'ext', clip: { from: 'back-vsc2', to: 'ext-enter', lead: land(w('v15b', 'type'), 'back-vsc2', 'ext-typing') } },
  { id: 'extDone', clip: { from: 'ext-enter', to: 'ext-done' } },
  { id: 'piStart', clip: { from: 'ext-done', to: 'pi-up', lead: land(w('v17', 'type'), 'ext-done', 'pi-typing') } },
  { id: 'tour', clip: { from: 'pi-up', to: 'login-typing' } },
  // ── Step 3 · Sign in ──
  { id: 'login', clip: { from: 'login-typing', to: 'auth-method', lead: w('v21', 'type', 0, -0.1) } },
  { id: 'method', clip: { from: 'auth-method', to: 'providers', lead: land(w('v22', 'choose'), 'auth-method', 'auth-method-enter') } },
  { id: 'prov2', clip: { from: 'providers', to: 'browser-method', lead: land(w('v23b', 'type'), 'providers', 'provider-typing') } },
  { id: 'browser', clip: { from: 'browser-method', to: 'login-url', lead: land(w('v24', 'choose'), 'browser-method', 'browser-method-enter') } },
  // login-url → the browser opens with claude.ai's page
  { id: 'web', clip: { from: 'login-url', to: 'auth-page', maxRate: 4 } },
  // the click was made by a person through VNC; the CAPTCHA after it is cut (auth-click → auth-ok)
  { id: 'authPage', clip: { from: 'auth-page', to: 'auth-click', lead: land(w('v27', 'authorize'), 'auth-page', 'auth-click') } },
  // held on the success page; the browser closing (and VS Code's size overlay after it) is cut
  { id: 'authOk', clip: hold('auth-ok') },
  { id: 'loggedIn', clip: { from: 'logged-in', to: 'model-typing' } },
  // ── Step 4 · Pick the model ──
  { id: 'modelCmd', clip: { from: 'model-typing', to: 'models', lead: w('v32', 'type', 0, -0.1) } },
  { id: 'models', clip: { from: 'models', to: 'model-search' } },
  { id: 'pick', clip: { from: 'model-search', to: 'model-set', lead: w('v34', 'type', 0, -0.1) } },
  { id: 'modelSet', clip: { from: 'model-set', to: 'prompt-typing' } },
  // ── Step 5 · Try it ──
  { id: 'prompt', clip: { from: 'prompt-typing', to: 'prompt-enter', lead: w('v36b', 'what', 0, -0.2) } },
  { id: 'answer', clip: { from: 'prompt-enter', to: 'answer', maxRate: 2 } },
  // dictation: a graphic over the held answer
  { id: 'dict', clip: { from: 'answer', to: 'end' } },
  // ── Step 6 · Change the code (take B) ──
  { id: 'code', clip: { from: 'code-begin', to: 'code-enter', lead: land(w('c1b', 'update'), 'code-begin', 'code-typing') } },
  { id: 'working', clip: { from: 'code-enter', to: 'code-done', maxRate: 3 } },
  { id: 'summary', clip: { from: 'code-done', to: 'restore-click' } },
  // the panel's resize (and VS Code's size overlay) is cut: restore-click → restored
  { id: 'build', clip: { from: 'restored', to: 'build-done', lead: land(w('c4', 'wrench'), 'restored', 'build-click'), maxRate: 3 } },
  { id: 'flash', clip: { from: 'build-done', to: 'flash-done', lead: land(w('c5', 'lightning'), 'build-done', 'flash-click'), maxRate: 3 } },
  // the panel's resize (and VS Code's size overlay) is cut: max2-click → maxed2
  { id: 'max2', clip: { from: 'flash-done', to: 'max2-click', lead: land(w('c6', 'maximize'), 'flash-done', 'max2-click') } },
  { id: 'mon', clip: { from: 'maxed2', to: 'mon-out', lead: land(w('c6b', 'monitor'), 'maxed2', 'monitor-click') } },
  { id: 'output', clip: { from: 'mon-out', to: 'monitor-exit' } },
  { id: 'editor', clip: { from: 'monitor-exit', to: 'editor', lead: w('c9', 'open', 0, -0.3), maxRate: 1.5 } },
  { id: 'walk', clip: { from: 'editor', to: 'ed-scroll' } },
  { id: 'walk2', clip: { from: 'ed-scroll', to: 'code-end' } },
  { id: 'outro', clip: hold('code-end') },
];

export const TAIL: Record<string, number> = {
  intro: 0.8, vsc: 0.4, site: 0.4, hero: 0.4, menu: 0.6, why: 0.5, prov: 0.5, prims: 0.6, top: 0.3, tabs: 0.4, curl: 0.5, leave: 0,
  term: 0.6, max: 0.6, cmd: 0.3, win: 0.6, node: 0.3, nodeY: 0.4, action: 0.5, install: 0.3, path: 0.6, start: 0.6,
  exit: 0.4, term2: 0.6, web2: 0.3, pkgLink: 0.4, pkgs: 0.5, filter: 0.4, results: 0.5, pkgPage: 0.6, leave2: 0,
  ext: 0.4, extDone: 0.6, piStart: 0.4, tour: 0.6, login: 0.4, method: 0.4, prov2: 0.4, browser: 0.3,
  web: 0.3, authPage: 0.6, authOk: 0.5, loggedIn: 0.8, modelCmd: 0.4, models: 0.5, pick: 0.5, modelSet: 0.6, prompt: 0.5,
  answer: 0.5, dict: 1.0, code: 0.4, working: 0.4, summary: 0.6, build: 0.4, flash: 0.4, max2: 0.3, mon: 0.4, output: 0.8,
  editor: 0.4, walk: 0.6, walk2: 0.6, outro: 3.0,
};

const span = (c: Clip) => tk(c.to) - tk(c.from);
export const SCENES = BEATS.map((b) => ({
  id: b.id,
  clip: b.clip,
  dur: +Math.max(SCENE_DUR[b.id] ?? 0, (b.clip.lead ?? 0) + span(b.clip) / (b.clip.maxRate ?? 1)).toFixed(2),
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
export const SECONDS = SCENES.reduce((a, s) => a + s.dur, 0);
export const INSTALL_PI_FRAMES = Math.round(SECONDS * FPS);

/** Output time → take time: each beat holds, plays its stretch, then holds. */
export function takeTime(t: number): number {
  let t0 = 0;
  for (const s of SCENES) {
    if (t < t0 + s.dur || s === SCENES[SCENES.length - 1]) {
      const a = tk(s.clip.from);
      const len = span(s.clip);
      const lead = s.clip.lead ?? 0;
      const rate = Math.max(1, len / (s.dur - lead));
      return Math.min(a + len, a + Math.max(0, t - t0 - lead) * rate);
    }
    t0 += s.dur;
  }
  return 0;
}
/** Output time at which the video reaches take event `id`. */
export function whenTake(id: string): number {
  const t = tk(id);
  let t0 = 0;
  for (const s of SCENES) {
    const a = tk(s.clip.from);
    const len = span(s.clip);
    if (t >= a && t <= a + len && len > 0) {
      const lead = s.clip.lead ?? 0;
      const rate = Math.max(1, len / (s.dur - lead));
      return +(t0 + lead + (t - a) / rate).toFixed(2);
    }
    t0 += s.dur;
  }
  if (LENIENT) return 0;
  throw new Error(`take event ${id} is in no beat`);
}

// ── narration ──────────────────────────────────────────────────────────────

export type VoLine = { id: string; scene: SceneId; at: number; text: string; say?: string; pause?: number };
/** "Pi" is said like "pie" (the voice read it as the letter P); "VS Code" as letters (not "versus"). */
const voiced = (s: string) => s.replace(/VS Code/g, 'V S Code').replace(/\bPi\b/g, 'Pie').replace(/\bpi\b(?!\.)/g, 'pie');
const L = (id: string, scene: SceneId, text: string, say?: string, pause?: number): VoLine => {
  const v = voiced(say ?? text);
  return { id, scene, at: at(id), text, say: v === text ? undefined : v, pause };
};

export const VO: VoLine[] = [
  // ── intro (overlay) ──
  L('i1', 'intro', "In the last video, you saw what an AI agent is, and why I use Pi. Now let's install it, and put it to work.", undefined, 0.8),
  L('i2', 'intro', "First, we'll look around Pi's website. Then you'll install Pi, add one extension, sign in, ask Pi a question, and have it change your code.", undefined, 0.5),
  L('v1', 'vsc', "I'm back in VS Code, with the hello world project you created in the first project video.", undefined, 0.8),

  // ── pi.dev ──
  L('w1', 'site', "Before installing anything, let's look around Pi's website, pi.dev.", "Before installing anything, let's look around Pi's website, pi dot dev.", 0.5),
  L('w2', 'hero', 'The headline says there are many agent harnesses, but this one is yours. Harness is just another name for an agent like Pi.', undefined, 0.4),
  L('w3', 'menu', 'Along the top is the menu. It has the documentation, the list of models Pi can use, and the packages, which is where the extensions are.', undefined, 0.5),
  L('w4', 'why', 'Further down, the part called Why Pi says that Pi is kept small on purpose. You adapt Pi to the way you work, and not the other way around.', undefined, 0.6),
  L('w5', 'prov', 'This part you saw in the last video. Pi works with more than fifteen providers, and hundreds of models. A provider is a company, or a service, that lets you use its models.', undefined, 0.5),
  L('w6', 'prims', "And here, it says that the features other agents build in, you can add to Pi yourself, with an extension, or install a package that someone else has made.", undefined, 0.5),
  L('w7', 'top', 'Back at the top is the command that installs Pi.', undefined, 0.6),
  L('w8', 'tabs', 'The curl tab has the command for Linux and a Mac.', undefined, 0.3),
  L('w9', 'tabs', 'On Windows, click PowerShell to see the Windows command.', undefined, 0.4),
  L('w10', 'curl', "I'm on Linux, so I'll use the curl one.", undefined, 0.4),

  // ── Step 1 · Install Pi ──
  L('v2', 'term', 'Back in VS Code, open a terminal. Press Ctrl and the backtick key, which is just below Escape.', 'Back in VS Code, open a terminal. Press Control, and the backtick key, which is just below Escape.', 0.6),
  L('v2b', 'term', 'You can also choose Terminal, New Terminal, from the menu.', undefined, 0.4),
  L('v2c', 'term', 'A terminal is a window where you type commands, and the computer types its answers back.', undefined, 0.4),
  L('v3', 'max', 'To give it more room, click the Maximize Panel button, at the top right of the panel.', undefined, 0.4),
  L('v4b', 'cmd', 'On Linux or a Mac, type the curl command from the website.', undefined, 0.4),
  L('v5', 'win', 'On Windows, type the PowerShell command instead. Then press Enter.', undefined, 0.4),
  L('v6', 'node', "Pi runs on Node.js, a program that runs apps written in JavaScript. This computer doesn't have it yet, so the installer offers to install it.", "Pi runs on Node J S, a program that runs apps written in JavaScript. This computer doesn't have it yet, so the installer offers to install it.", 0.3),
  // v7/v7b split: in one clip the voice stopped for 1.7 s after "Enter.", and "Node J S" came out as "Node J" (review 26 Nov 2026)
  L('v7', 'nodeY', 'Type y, and press Enter.', 'Type Y, and press Enter.', 0.3),
  L('v7b', 'nodeY', "If you already have Node.js, you won't see this question.", "If you already have Node, J S, you won't see this question.", 0.5),
  L('v8', 'action', 'Next, it shows where Pi will go, and asks what to do.', undefined, 0.4),
  L('v8b', 'action', 'Press y to install Pi.', 'Press Y, to install Pi.', 0.3),
  L('v10', 'path', "Once Pi is installed, the installer asks to add Pi's folder to your PATH. The PATH is the list of folders your terminal looks in for commands.", "Once Pi is installed, the installer asks to add Pi's folder to your path. The path is the list of folders your terminal looks in for commands.", 0.3),
  L('v11', 'path', 'Type y, so that typing pi works in every new terminal.', 'Type Y, so that typing pi works in every new terminal.', 0.3),
  L('v12', 'start', "Then it offers to start Pi. This time, type the letter n, because there's one more thing to add first.", "Then it offers to start Pi. This time, type the letter N, because there's one more thing to add first.", 0.4),
  L('v13', 'exit', 'This terminal was opened before Pi went on the PATH, so close this terminal. Type exit.', 'This terminal was opened before Pi went on the path, so close this terminal. Type exit.', 0.4),
  L('v14', 'term2', 'Then press Ctrl and backtick again, to open a new one.', 'Then press Control and backtick again, to open a new one.', 0.3),

  // ── Step 2 · Add the extension ──
  L('x1a', 'web2', "Out of the box, Pi signs in to Claude with an API key. To use a Claude subscription instead, you add an extension. So let's see where extensions come from.", 'Out of the box, Pi signs in to Claude with an A P I key. To use a Claude subscription instead, you add an extension. So, let\'s see where extensions come from.', 0.8),
  L('x1b', 'pkgLink', 'Back on pi.dev, click Packages, in the menu.', 'Back on pi dot dev, click Packages, in the menu.', 0.3),
  L('x2', 'pkgs', 'This page lists the packages people have shared. A package is how an extension is shared, and there are more than five thousand of them.', undefined, 0.4),
  // x3: "anthropic auth" came out as "anthropic aath"; set off by commas, "auth" is said "awth" (review 26 Nov 2026)
  L('x3', 'filter', 'To find the one I use, type anthropic auth in the filter, and press Enter.', 'To find the one I use, type anthropic, auth, in the filter, and press Enter.', 0.4),
  L('x4', 'results', 'A few packages do this job. The one I use is pi-anthropic-auth, by gotgenes.', 'A few packages do this job. The one I use is Pi Anthropic Auth, by got genes.', 0.4),
  L('x5', 'pkgPage', 'Its page says what it does, and it shows the command that installs it.', undefined, 0.4),
  L('v15b', 'ext', 'Back in the terminal, type pi install, and then the package name.', 'Back in the terminal, type pie, install, and then the package name.', 0.5),
  L('v16', 'extDone', "An extension runs code on your computer, so only install ones you trust. This one is open source, which means its code is public, so anyone can check what it does.", undefined, 0.4),
  L('v17', 'piStart', 'Now start Pi. Type pi, and press Enter.', undefined, 0.5),
  L('v18', 'tour', 'This is Pi. Near the top, it lists the extension it loaded.', undefined, 0.4),
  L('v19', 'tour', 'At the bottom is the box where you type, and under it is the folder Pi works in, which is your project.', undefined, 0.4),
  L('v20', 'tour', "The warning in yellow says there are no models yet, because you haven't signed in.", undefined, 0.4),

  // ── Step 3 · Sign in ──
  L('v21', 'login', 'Commands for Pi itself start with a slash. Type slash login, and press Enter.', undefined, 0.5),
  L('v22', 'method', "Choose Sign in with an account. That's the one for a subscription.", undefined, 0.3),
  L('v23', 'prov2', 'Then Pi lists the providers you can sign in to.', undefined, 0.3),
  L('v23b', 'prov2', 'Type anthropic, and press Enter.', undefined, 0.3),
  L('v24', 'browser', 'Choose Browser login.', undefined, 0.3),
  L('v25', 'web', "Pi opens the Claude website in your browser. If you aren't signed in to Claude there yet, sign in first.", undefined, 0.3),
  L('v26', 'authPage', "The page asks whether Claude Code may connect to your account. Pi signs in the same way as Claude Code, which is the agent made by Anthropic, so that's the name you see.", undefined, 0.4),
  L('v27', 'authPage', 'Click Authorize.', undefined, 0.3),
  L('v28', 'authOk', 'The page says Authentication successful, so you can close it, and go back to VS Code.', undefined, 0.3),
  L('v29', 'loggedIn', 'Back in Pi, it says you are logged in, and it has picked Opus 5.5 for you.', 'Back in Pi, it says you are logged in, and it has picked Opus five point five for you.', 0.5),
  L('v30', 'loggedIn', "Under that is a second warning. When you use your subscription in an app that isn't made by Anthropic, the usage can be billed as extra usage, instead of coming out of your plan.", undefined, 0.6),
  L('v31', 'loggedIn', 'So after your first session, open your usage page on the Claude website, and check what it shows.', undefined, 0.4),

  // ── Step 4 · Pick the model ──
  L('v32', 'modelCmd', 'To choose a model yourself, type slash model, and press Enter.', undefined, 0.6),
  L('v33', 'models', 'The list shows every model you can use, older versions included.', undefined, 0.3),
  L('v34', 'pick', 'Type opus-5-5 to find the one you want, and press Enter.', 'Type opus, five, five, to find the one you want, and press Enter.', 0.4),
  L('v35', 'modelSet', 'The bottom right corner shows claude-opus-5-5. That is the model Pi is using.', 'The bottom right corner shows Opus five five. That is the model Pi is using.', 0.4),

  // ── Step 5 · Try it ──
  L('v36', 'prompt', "Let's check that it works, by asking Pi a question about your project.", undefined, 0.6),
  L('v36b', 'prompt', 'What does this project do?', undefined, 0.3),
  L('v37', 'answer', 'Pi runs a command that lists your files and reads main.c, and then it answers. This is a basic ESP-IDF project that prints Hello world once, when it starts.', 'Pi runs a command that lists your files and reads main dot C, and then it answers. This is a basic ESP-IDF project that prints Hello world once, when it starts.', 0.3),

  // ── dictation (overlay) ──
  L('d1', 'dict', "So far, I've typed every prompt. But you don't have to type them. You can say them out loud, and dictation software types them for you.", undefined, 1.0),
  L('d2', 'dict', 'There are lots of ways to get dictation working, and the best one depends on the operating system on your computer.', undefined, 0.5),
  L('d3', 'dict', "On my Linux machine, I use VoxType, with a speech model called Parakeet. It's an AI that turns your speech into text, and it runs on your own computer.", 'On my Linux machine, I use Vocks Type, with a speech model called Parakeet. It\'s an AI that turns your speech into text, and it runs on your own computer.', 0.5),
  L('d4', 'dict', 'But there are lots of different options, for every operating system.', undefined, 0.4),
  L('d5', 'dict', 'An easy way to find one is to ask Pi. Type something like: What free dictation software will work best on my machine? Then follow its instructions.', undefined, 0.5),

  // ── Step 6 · Change the code (take B; narrate the take you got) ──
  L('c0', 'code', "Now let's have Pi change the code. Hello world is a bit plain, so let's have the chip tell us about itself.", undefined, 1.0),
  // c1 says what we'll ask for; c1b reads the prompt word for word as it is typed (review 26 Nov 2026)
  L('c1', 'code', "Let's ask Pi to print the chip's serial number, its type, and what it can do. You type what you want in plain words, like this.", undefined, 0.4),
  L('c1b', 'code', "Update main.c so it also prints the chip's unique serial number, the type of chip it is, and its capabilities. Don't build it, I'll build and flash it myself.", "Update main dot C so it also prints the chip's unique serial number, the type of chip it is, and its capabilities. Don't build it, I'll build and flash it myself.", 0.5),
  L('c2', 'working', 'Pi looks up the ESP-IDF functions it needs, and then it writes the new main.c.', 'Pi looks up the ESP-IDF functions it needs, and then it writes the new main dot C.', 0.4),
  L('c3', 'summary', "When it's done, Pi tells you what it changed.", undefined, 0.4),
  L('c3b', 'summary', "The serial number is the chip's MAC address. It's set at the factory, and it's different on every chip.", undefined, 0.4),
  L('c3c', 'summary', 'Pi also changed the CMakeLists file in the main folder, so that the build knows which parts of ESP-IDF the new code uses.', 'Pi also changed the C make lists file in the main folder, so that the build knows which parts of ESP-IDF the new code uses.', 0.4),
  L('c4', 'build', "Let's try it on the board. As in the first project video, click the wrench icon to build it.", undefined, 0.6),
  L('c5', 'flash', 'Then click the lightning icon, to flash it.', undefined, 0.4),
  L('c6', 'max2', 'This time, the output is longer, so click Maximize Panel first.', undefined, 0.4),
  L('c6b', 'mon', 'Then click the monitor icon.', undefined, 0.3),
  L('c7', 'output', 'After Hello world, the board prints four new lines.', undefined, 0.5),
  L('c7b', 'output', 'First, the serial number, which is the MAC address.', undefined, 0.4),
  L('c7c', 'output', 'Then the chip. It is an ESP32-S3, revision 0.1, with two cores, which are the parts of the chip that run code.', 'Then the chip. It is an ESP32 S3, revision zero point one, with two cores, which are the parts of the chip that run code.', 0.4),
  L('c7d', 'output', 'Then what it can do: Wi-Fi, and BLE, which is short for Bluetooth Low Energy.', 'Then what it can do: Wi-Fi, and B L E, which is short for Bluetooth Low Energy.', 0.4),
  L('c7e', 'output', 'The last line is the flash memory the project is set up to use, two megabytes. This board really has sixteen, and that is what the yellow warning above it says.', undefined, 0.4),
  L('c9', 'editor', 'So how does the code do it? Close the monitor, and open main.c.', 'So how does the code do it? Close the monitor, and open main dot C.', 0.8),
  L('k1', 'walk', 'The new include lines bring in the parts of ESP-IDF that the code uses.', undefined, 0.5),
  L('k2', 'walk', 'This new function turns the model number of the chip into a name, like ESP32-S3.', 'This new function turns the model number of the chip into a name, like ESP32 S3.', 0.4),
  L('k3', 'walk', 'In app_main, this call reads the MAC address into six bytes, and printf prints them, with colons in between.', 'In app main, this call reads the MAC address into six bytes, and print F prints them, with colons in between.', 0.5),
  L('k4', 'walk', 'esp_chip_info fills in info with the model of the chip, its revision, and its number of cores, and printf prints those too.', 'E S P chip info fills in info, with the model of the chip, its revision, and its number of cores. And print F prints those too.', 0.4),
  L('k5', 'walk2', 'Further down, each of these lines checks one thing the chip can do, like Wi-Fi or BLE, and adds its name to the Features line.', 'Further down, each of these lines checks one thing the chip can do, like Wi-Fi or B L E, and adds its name to the features line.', 0.5),
  L('z1', 'outro', "That's Pi: installed, signed in, and changing your code for you. Next up is ESP32 chips and boards.", undefined, 0.8),
];

// ── cues (absolute seconds) ────────────────────────────────────────────────

const A = (scene: SceneId, t: number) => +(sceneStart(scene) + t).toFixed(2);

/** Cues for the overlays (Overlay.tsx). */
export const OV = {
  introIn: 0,
  introOut: sceneStart('vsc') - 0.1,
  map: A('intro', at('i2')),
  steps: [w('i2', 'look'), w('i2', 'install'), w('i2', 'add'), w('i2', 'sign'), w('i2', 'ask'), w('i2', 'change')].map((x) => A('intro', x)),
  dictIn: sceneStart('dict'),
  dictOut: sceneStart('code') - 0.1,
  say: A('dict', w('d1', 'say')),
  type: A('dict', w('d1', 'dictation')),
  ways: A('dict', w('d2', 'lots')),
  os: A('dict', w('d2', 'operating')),
  linux: A('dict', w('d3', 'linux')),
  voxtype: A('dict', w('d3', 'vox')),
  parakeet: A('dict', w('d3', 'parakeet')),
  local: A('dict', w('d3', 'own')),
  options: A('dict', at('d4')),
  ask: A('dict', w('d5', 'ask')),
  question: A('dict', w('d5', 'what')),
  follow: A('dict', w('d5', 'follow')),
};

export const CUE = {
  vsc: A('vsc', 0.3),
  // pi.dev
  site: whenTake('site'),
  hero: A('hero', w('w2', 'headline')),
  harness: A('hero', w('w2', 'harness', 1)),
  menu: A('menu', w('w3', 'menu')),
  packagesLink: A('menu', w('w3', 'packages')),
  why: whenTake('site-why'),
  prov: whenTake('site-providers'),
  provider: A('prov', w('w5', 'provider')),
  prims: whenTake('site-prims'),
  installBox: whenTake('install-box'),
  curlTab: A('tabs', w('w8', 'curl')),
  psClick: whenTake('ps-click'),
  psShown: whenTake('ps-shown'),
  curlShown: whenTake('curl-shown'),
  // install
  termKey: A('term', w('v2', 'ctrl')),
  menuTerm: A('term', w('v2b', 'terminal')),
  termOpen: whenTake('term-open'),
  termDef: A('term', w('v2c', 'terminal')),
  maxBtn: A('max', w('v3', 'maximize')),
  maxClick: whenTake('max-click'),
  maxed: whenTake('maxed'),
  type: A('cmd', w('v4b', 'type')),
  typed: whenTake('cmd-typed'),
  win: A('win', at('v5')),
  winOut: A('win', end('v5') - 0.6),
  enter: whenTake('cmd-enter'),
  logo: whenTake('logo'),
  nodeAsk: whenTake('node-ask'),
  nodeY: A('nodeY', w('v7', 'type')),
  action: A('action', w('v8', 'shows')),
  actionY: A('action', w('v8b', 'press')),
  pathAsk: whenTake('path-ask'),
  pathDef: A('path', w('v10', 'list')),
  pathY: A('path', w('v11', 'type')),
  startAsk: A('start', at('v12')),
  startN: A('start', w('v12', 'type')),
  exit: A('exit', w('v13', 'type')),
  term2Key: A('term2', w('v14', 'ctrl')),
  term2: whenTake('term2'),
  // packages
  web2: sceneStart('web2'),
  pkgLink: whenTake('pkg-link'),
  pkgClick: whenTake('pkg-click'),
  pkgs: whenTake('pkgs'),
  pkgsCount: A('pkgs', w('x2', '5')), // Whisper writes "5,000"
  pkgsAll: whenTake('pkgs-all'),
  filterType: A('filter', w('x3', 'type')),
  results: whenTake('results'),
  resultName: A('results', w('x4', 'one')),
  pkgPage: whenTake('pkg-page'),
  pkgCmd: A('pkgPage', w('x5', 'command')),
  // extension
  extType: A('ext', w('v15b', 'type')),
  extTyped: whenTake('ext-typed'),
  extDone: whenTake('ext-done'),
  trust: A('extDone', w('v16', 'trust')),
  piType: A('piStart', w('v17', 'type')),
  piUp: whenTake('pi-up'),
  piExt: A('tour', w('v18', 'extension')),
  piBox: A('tour', w('v19', 'box')),
  piFolder: A('tour', w('v19', 'folder')),
  piWarn: A('tour', w('v20', 'warning')),
  // sign in
  login: A('login', w('v21', 'slash', 0)),
  authMethod: whenTake('auth-method'),
  authMethodEnter: whenTake('auth-method-enter'),
  account: A('method', w('v22', 'choose')),
  providers: whenTake('providers'),
  providerEnter: whenTake('provider-enter'),
  provType: A('prov2', w('v23b', 'type')),
  browserMethod: whenTake('browser-method'),
  browserEnter: whenTake('browser-method-enter'),
  browserPick: A('browser', w('v24', 'choose')),
  web: A('web', 0),
  authPage: whenTake('auth-page'),
  claudeCode: A('authPage', w('v26', 'claude')),
  authorize: A('authPage', w('v27', 'authorize')),
  authOk: A('authOk', 0.2),
  loggedIn: A('loggedIn', w('v29', 'says', 0, 0.3)), // Whisper hears "lobbed in"
  billing: A('loggedIn', w('v30', 'second')),
  usage: A('loggedIn', w('v31', 'usage')),
  // model
  modelCmd: A('modelCmd', w('v32', 'type')),
  models: whenTake('models'),
  pick: A('pick', w('v34', 'type')),
  picked: whenTake('model-pick'),
  modelSet: A('modelSet', w('v35', 'bottom')),
  // try it
  prompt: A('prompt', w('v36b', 'what', 0, -0.2)),
  promptTyped: whenTake('prompt-typed'),
  answer: whenTake('answer'),
  answerSay: A('answer', w('v37', 'answers')),
  // change the code
  code: sceneStart('code'),
  codeType: A('code', w('c1b', 'update')),
  codeTyped: whenTake('code-typed'),
  codeEnter: whenTake('code-enter'),
  codeDone: whenTake('code-done'),
  summary: A('summary', at('c3')),
  restored: sceneStart('build'),
  buildItem: A('build', w('c4', 'wrench')),
  buildDone: whenTake('build-done'),
  flashItem: A('flash', w('c5', 'lightning')),
  flashDone: whenTake('flash-done'),
  max2: A('max2', w('c6', 'maximize')),
  monItem: A('mon', w('c6b', 'monitor')),
  monOut: whenTake('mon-out'),
  serialSum: A('summary', w('c3b', 'serial')),
  cmake: A('summary', w('c3c', 'cmake')),
  outNew: A('output', w('c7', 'four')),
  outSerial: A('output', at('c7b')),
  outChip: A('output', at('c7c')),
  outCores: A('output', w('c7c', 'cores')),
  outFeat: A('output', at('c7d')),
  outFlash: A('output', at('c7e')),
  outWarn: A('output', w('c7e', 'yellow')),
  editor: whenTake('editor'),
  walk: sceneStart('walk'),
  kInclude: A('walk', at('k1')),
  kName: A('walk', at('k2')),
  kMac: A('walk', w('k3', 'call')),
  kPrint: A('walk', w('k3', 'printf')),
  kChip: A('walk', at('k4')),
  walk2: whenTake('editor2'),
  kFeat: A('walk2', at('k5')),
  outro: A('outro', at('z1')),
};

/** Step pills: [first beat, label]. No pill while pi.dev is on screen: top left, it covers the
 *  browser's address bar (review 26 Nov 2026). So no "Pi's website" pill, and Step 2's pill waits
 *  for VS Code (`ext`). */
const STEP_BEATS: [SceneId, string][] = [
  ['term', 'Step 1 · Install Pi'],
  ['ext', 'Step 2 · Add the extension'],
  ['login', 'Step 3 · Sign in'],
  ['modelCmd', 'Step 4 · Pick the model'],
  ['prompt', 'Step 5 · Try it'],
  ['code', 'Step 6 · Change the code'],
];
/** A pill ends early before these beats (a browser on pi.dev, or the dictation overlay). */
const PILL_END: Record<string, SceneId> = { 'Step 1 · Install Pi': 'web2', 'Step 5 · Try it': 'dict' };
export const CHAPTERS = STEP_BEATS.map(([b, text], i) => ({
  from: sceneStart(b),
  to: sceneStart(PILL_END[text] ?? (i + 1 < STEP_BEATS.length ? STEP_BEATS[i + 1][0] : 'outro')),
  text,
}));

/** SFX, cued from the same values as the visuals they belong to. */
export const SOUND: { t: number; kind: 'tick' | 'thump' | 'blip'; f?: number; amp?: number }[] = [
  ...OV.steps.map((t) => ({ t, kind: 'tick' as const, f: 2400, amp: 0.06 })),
  ...[OV.voxtype, OV.parakeet, OV.ask].map((t) => ({ t, kind: 'tick' as const, f: 2400, amp: 0.06 })),
  ...[CUE.psClick, CUE.termKey, CUE.maxBtn, CUE.nodeY, CUE.actionY, CUE.pathY, CUE.startN, CUE.term2Key, CUE.pkgClick, CUE.account,
    CUE.provType, CUE.browserPick, CUE.authorize, CUE.pick, CUE.buildItem, CUE.flashItem, CUE.monItem]
    .map((t) => ({ t, kind: 'tick' as const, f: 3100, amp: 0.05 })),
  { t: CUE.extDone, kind: 'blip', amp: 0.06 },
  { t: CUE.piUp, kind: 'thump', amp: 0.16 },
  { t: CUE.authOk, kind: 'blip', amp: 0.07 },
  { t: CUE.modelSet, kind: 'blip', amp: 0.05 },
  { t: CUE.answerSay, kind: 'thump', amp: 0.18 },
  { t: CUE.codeDone, kind: 'blip', amp: 0.06 },
  { t: CUE.buildDone, kind: 'blip', amp: 0.05 },
  { t: CUE.flashDone, kind: 'blip', amp: 0.05 },
  { t: CUE.monOut, kind: 'thump', amp: 0.18 },
];
