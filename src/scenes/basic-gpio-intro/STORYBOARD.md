# Basic GPIO intro: storyboard v2

> **v2 (review pass, 28 Nov 2026):** reviewed against the current rules (`AGENTS.md`, the
> explainer-video skill: section intro, define every word with a picture, teach driving not the
> engine, sound like a teacher, show it moving, no promises about the course, code
> syntax-coloured, ESP-IDF v6.0.2, larger type, numbered render, the author's cloned voice).
> Findings and fixes below; the per-scene tables further down are the v2 script as built.
> Scenes kept (want · what · map · needs · go); lines added inside them. Narrated in
> `chatterbox:mair`; the edge-tts plan on this machine is only for checking cues and fit, the
> Linux run re-plans in the clone.

### v2 findings

| Scene | Line | What fails | Rule | Fix |
|---|---|---|---|---|
| Want | w1 | opens on the board ("Here's an ESP32 on a breadboard"), not on a real-world want | Section intro: the want · The problem: "Let's say you want …" · a real-world example with a graphic | w1 opens on the letterbox from the course's first video (Setup intro), drawn with the shared `LetterboxFront`: a letter pushes the flap open on "flap", the light comes on on "light" (chips `flap opens →` / `← light on`) |
| Want | w1 | "LED" and "button" used without a definition | Define every word, with a picture | w2 maps the flap's switch to a **push button** ("connects two wires while you hold it down"), w3 maps the light to an **LED** ("a small electric light"); each part draws in on the bench on its word, with a chip naming what it stands for (`the switch on the flap`, `the light`) |
| Want | w2 (old) | "By the end of this section": *section* is not the course's word (setup-intro defines *module*), and *module* is not defined yet at that point | One word per idea | w4 "By the end of these videos …"; *module* is re-defined in the map (m1) |
| Want | view | chip `reads 1` / `reads 0 · pressed`: 1 and 0 and "pressed reads 0" appear before anything explains them | Define every word · context before detail | chip `your code: pressed` on the press only; 1 / 0 and "pressed → 0" are explained in scene 2 (g3d, g4b) |
| Want | w3 (old) | "the outside world" is abstract after a concrete want | Plain words | w5 "So how does your code reach a button and an LED?" |
| What | g1 | "pins" used without a definition | Define every word, with a picture | g1 "A pin is a metal leg of the chip, and you wire your parts to it." (the GPIO output video's wording), with a pink pin glyph and `a pin: a metal leg of the chip: you wire your parts to it` beside the lit pins |
| What | g1 | one line carried pins + GPIO + its expansion | One idea per line | split into g1 (pins) and g1b (GPIO = general-purpose input and output) |
| What | g3 | "high" / "low" given as values but *level* never named; "volts" undefined | Define every word | g3 "your code sets its level, which is either high or low"; g3b high = 3.3 V → LED lights, low = 0 V → dark (the LED follows on each word); new g3c "Volts measure how hard the pin pushes." with its own row in the panel |
| What | g3 / g4 | the picture shows 1 / 0 but the VO never says high = 1, low = 0 | Every number on screen is said | new g3d "In your code, high is a one, and low is a zero."; the code chip shows `high`/`low` until g3d, then `1`/`0` |
| What | g4 | the picture showed "pressed → 0 V → 0" with no word about it (the opposite of what a beginner expects) | Teach driving: say what the learner will notice · show it moving | new g4b "Here, pressing the button pulls the pin low, so your code reads a zero. When you let go, it reads a one."; the press and the release land on "pressing" and "let go"; the pin shows `low`/`high` (the levels just defined) instead of volts; row `pressed → 0 · let go → 1` |
| What | g1–g2 | "If you make…" lines chained clauses; "It does it through its pins" (bare pronoun) | Sound like a teacher | "The answer is: through its pins."; "Make a pin an output, and …" / "Make a pin an input, and it works the other way round: …" |
| What | views | labels 18–24 px | Larger type | panel titles 20 px, labels 24 px, values 44 px, rows 26–28 px; rail labels in the levels view 30 px, "nothing in between" 36 px |
| Map | m1–m3 | "This section has two videos": the module is now taught in three parts (theory, build, bench camera); the build and the bench are missing | Course order (`AGENTS.md`) · per-video brief | four cards in one row under three labelled brackets: `1 · THEORY` (GPIO output, GPIO input), `2 · BUILD`, `3 · ON THE BENCH`; m1 re-defines *module* ("a group of videos on one topic", setup-intro's words); new m2 (theory), m5 (build), m6 (on the bench); the build and bench cards carry no slug (not made yet) |
| Map | cards | `gpio_set_direction`, `gpio_set_level`, `gpio_set_pull_mode`, `gpio_get_level` on the cards: four function names nothing explains, for a viewer who hasn't typed a line yet | Define every word · keep it simple (the newest intro, setup-intro, has no calls on its cards) | calls removed from the cards; the promises say it in plain words |
| Map | card 2 demo | the shared `ButtonLed` vignette prints `I button: presses: 3` (an `ESP_LOGI` line): the GPIO input video now prints with `printf` (`presses: 1`), and logging comes in Core skills | Course order: only what's taught | local `ButtonCount` demo: button → LED, and `presses: N` |
| Map | m3 | "drive an LED" (*drive* undefined here) | Plain words | "you make a pin an output, and blink the LED" |
| Map | m4 | "reads a button" said once; *polled* input not shown | Per-video brief (polled input) | "your code reads the button over and over, lights the LED while it's held, and counts the presses" |
| Needs | n1–n2 | "breadboard", "resistor", "ohm" undefined | Define every word, with a picture | new n1b (breadboard: holes, parts pushed in, connected underneath) with an animated breadboard: an LED and wires drop in on "push", the columns under them light up on "connect"; n2 defines the resistor ("a small part that holds back the electricity to protect the LED") over a wire with electricity flowing, fewer dots getting past the resistor on "holds"; new n2b "Pick a 220 ohm one. Ohms measure how much a resistor holds back." |
| Needs | n3 view | a terminal with `idf.py build` / `idf.py -p PORT flash monitor`: the course builds, flashes and monitors with the VS Code buttons (Your first project), and `idf.py` / `-p PORT` are never explained | Course order · define every word | the box shows `ESP-IDF in VS Code · installed in the Setup module` and three step tiles (build: your code → a program · flash: copied onto the board · monitor: shows what it prints) with the icons the first project used (wrench, lightning, screen), each lighting on its word in n4 |
| Needs | n3 | "ESP-IDF, version six, so you can build, flash and watch the log": the viewer installed ESP-IDF in Setup; *log* is not the word the first project used (monitor) | Name the video, not "last time" · one word per idea | n3 "you need ESP-IDF in VS Code, which you installed in the Setup module"; n4 "just like in Your first project: build the program, flash it onto the board, and watch what it prints in the monitor" |
| Needs | n4 (old) | "This is the first section, so that's all you need" / checklist `no earlier section needed`: false now (Setup comes first) | Course order | n5 "And that's everything you need."; checklist: board · USB cable · breadboard · wires / LED · 220 Ω resistor · push button / ESP-IDF in VS Code |
| Needs | parts | board sub `WROOM-32 module`: names a model (the author's call for setup-intro: "an ESP32 board, no model named") and uses *module* in its hardware sense | One word per idea | sub removed |
| Go | z1 | no caption on the beat | Captions on every beat | caption `first up: GPIO output` |
| All | say | edge-tts spellings ("G P I O" inline, hand-spelt "E S P I D F", numbers as digits) | Your voice | the clone's forms as in setup-intro / chips-and-boards / the GPIO output video: "G P I O", "V S Code", "A I agent", numbers as words ("three point three", "two hundred and twenty"); ESP-IDF left to `speakable()` |
| All | render | output `out/1-basic-gpio/basic-gpio-intro.mp4`, no `NUMBER` | Numbered render | `NUMBER = 0` in `timeline.ts` (`scripts/intro-audio.ts` already builds `out/1-basic-gpio/0-basic-gpio-intro-stems/` from it); the `package.json` render path is the parent's edit |
| All | code | no code is written out in this video now (the calls left the cards) | Code on screen is syntax-coloured | nothing to colour; the only code-like text is the prompt line in the build card (`> use the button + the LED`, a prompt, not C) |
| — | promises | searched the VO and every card for "later", "next time", "we'll", "the rest of the course", later modules | No promises | none; the only forward reference is "First up: GPIO output" |
| Want / Map | kit labels | the shared `Bench` writes `GPIO 18` / `GPIO 2` under the parts in the want (before GPIO is defined) and its labels are 16–19 px | Define every word · larger type | **not fixable here** (`src/scenes/intro/kit.tsx` is shared): see the report |

- Slug `basic-gpio-intro`, composition `BasicGPIOIntro`, output `out/1-basic-gpio/0-basic-gpio-intro.mp4`. Edge-tts plan: 185.7 s (3:06), up from 100.4 s (v1); the clone's length will differ (the Linux run re-plans).
- Module 1's intro video, after Setup's last video (chips and boards). A **section intro**: no call is pulled apart, no argument cards, no code (`SCRIPT.md`, "Section intro").
- Every claim is sourced in `FACTS.md`.
- Hardware picture: the `Wroom` drawing (via the intro kit's `Bench`), with the LED + 220 Ω on GPIO 2 and the button on GPIO 18 (the same as the module's videos); the letterbox from `src/scenes/intro/letterbox.tsx` (shared with the Setup intro and the course trailer).
- Words defined on first use, with a picture: push button, LED, pin, GPIO, output, input, level, high / low, volts, 1 / 0, digital, module (re-defined), breadboard, resistor, ohm; build / flash / monitor re-said in plain words from Your first project.

| # | Scene | Job |
|---|---|---|
| 1 | The want | the letterbox: a letter opens the flap, the light comes on → on your desk, a push button and an LED; by the end your code switches one and reads the other |
| 2 | What it is | pins → GPIO = general-purpose input/output; output: your code sets the level, high = 3.3 V, low = 0 V, volts, 1 / 0; input: your code reads the level, pressed → 0; two levels = digital |
| 3 | The map | a module in three parts: theory (GPIO output, GPIO input) · build · on the bench |
| 4 | What you need | the parts (breadboard and resistor explained), and ESP-IDF in VS Code from the Setup module: build, flash, monitor |
| 5 | Go | "First up: GPIO output" |

## 1 · The want
| VO | Visual |
|---|---|
| w1 "Let's say you want to build the letterbox from the course's first video: when a letter pushes the flap open, a light comes on." | the letterbox fades in; on "letter" an envelope slides into the slot (the flap tips), `flap opens →` on "flap"; the LED lights on "light", `← light on` |
| w2 "On your desk, the switch on the flap becomes a push button, which connects two wires while you hold it down." | crossfade to the bench (the module drawing); the button draws in on "button", wired to GPIO 18, chip `the switch on the flap` |
| w3 "And the light becomes an LED, which is a small electric light." | the LED + resistor draw in on "LED", wired to GPIO 2, chip `the light` |
| w4 "By the end of these videos, your code will switch that LED on and off, and read that button." | the LED blinks twice on "switch"; the button is pressed on "read", chip `your code: pressed` |
| w5 "So how does your code reach a button and an LED?" | everything dims except the pins, which light up along the module's edges on "reach" |

## 2 · What it is
| VO | Visual |
|---|---|
| g1 "The answer is: through its pins. A pin is a metal leg of the chip, and you wire your parts to it." | the pins light up one after another on "pins"; on "metal": a pink pin glyph, `a pin` · `a metal leg of the chip: you wire your parts to it` |
| g1b "Most of the pins are GPIO pins. GPIO is short for general-purpose input and output." | the hero word **GPIO**, then **G**eneral-**P**urpose **I**nput / **O**utput letter by letter on "general" |
| g2 "They're called general-purpose because your code decides what each pin does: it can be an output, or an input." | one pin, `a GPIO pin`, with a two-way switch `output` / `input` on "decides" |
| g3 "Make a pin an output, and your code sets its level, which is either high or low." | the switch flips to output; the output panel lights: your code `low` → the pin `0 V` → LED (dark) |
| g3b "High puts 3.3 volts on the pin, and the LED lights up. Low puts zero volts on it, and the LED goes dark." | on "high": `high` · `3.3 V` · LED lit; on "low": `low` · `0 V` · dark; row `high = 3.3 V · low = 0 V` |
| g3c "Volts measure how hard the pin pushes." | row `volts = how hard the pin pushes` |
| g3d "In your code, high is a one, and low is a zero." | the code chip turns into `1` / `0`, row `in your code: high = 1 · low = 0`; the output toggles once a second |
| g4 "Make a pin an input, and it works the other way round: your code reads the level that the pin sees." | the switch flips to input; the input panel lights: button (`let go`) → the pin `high` → your code `1` |
| g4b "Here, pressing the button pulls the pin low, so your code reads a zero. When you let go, it reads a one." | pressed on "pressing": `pressed` → `low` → `0`; released on "let go": `let go` → `high` → `1`; row `pressed → 0 · let go → 1`; then a press every 2 s |
| g5 "There are only two levels, with nothing in between, and that's what digital means." | a square wave between `3.3 V · high · 1` and `0 V · low · 0`; `nothing in between` on "nothing"; **digital** on "digital" |

## 3 · The map
| VO | Visual |
|---|---|
| m1 "These videos make up a module, which is a group of videos on one topic, and this one is taught in three parts." | four dim cards in a row, three dim brackets above them; kicker `Basic GPIO · the module` |
| m2 "The first part is theory: two short animated videos." | the bracket `1 · THEORY` over cards 1–2 lights |
| m3 "In GPIO output, you make a pin an output, and blink the LED." | card 1 lights: **GPIO output** · `make a pin an output, and blink the LED` · a blinking LED (`GPIO 2 · blink`) · `gpio` |
| m4 "In GPIO input, your code reads the button over and over, lights the LED while it's held, and counts the presses." | card 2 lights: **GPIO input** · `read the button over and over: the LED follows it, the presses are counted` · button → LED, `presses: N` · `gpio-input` |
| m5 "Then comes the build: you watch an AI agent write a small app that uses both, and run it on the real board." | `2 · BUILD` lights, card 3: **Build** · `an AI agent writes a small app that uses both, on the real board` · a prompt `> use the button + the LED`, code lines appearing (no slug) |
| m6 "And last, you see the real board do it, on camera." | `3 · ON THE BENCH` lights, card 4: **On the bench** · `the real board, on camera` · a camera frame, `REC`, a blinking LED (no slug) |

## 4 · What you need
| VO | Visual |
|---|---|
| n1 "On the bench, you need your ESP32 board and its USB cable, a breadboard, and a few wires." | parts appear one by one on their words: ESP32 board · USB cable · breadboard · jumper wires |
| n1b "A breadboard is a board full of little holes. You push the parts and wires in, and the holes connect them underneath." | below the parts, a breadboard; an LED and three wires drop into the holes on "push"; the columns under them light up on "connect": `each column of holes is connected underneath` |
| n2 "You also need an LED, a push button, and a resistor, which is a small part that holds back the electricity to protect the LED." | parts: an LED · push button · 220 Ω resistor (`red · red · brown · gold`); the box: a wire with electricity (dots) flowing through a big resistor into a lit LED; on "holds" fewer dots get past it, `holds back the electricity` |
| n2b "Pick a 220 ohm one. Ohms measure how much a resistor holds back." | `220 Ω · ohms = how much it holds back` under the resistor |
| n3 "On your computer, you need ESP-IDF in VS Code, which you installed in the Setup module." | the box: `ESP-IDF in VS Code · installed in the Setup module`, three dim step tiles |
| n4 "And you use it just like in Your first project: build the program, flash it onto the board, and watch what it prints in the monitor." | the tiles light on their words: wrench **build** `your code → a program` → lightning **flash** `copied onto the board` → screen **monitor** `shows what it prints` |
| n5 "And that's everything you need." | the box under the parts turns into the checklist, which ticks: board · USB cable · breadboard · wires / LED · 220 Ω resistor · push button / ESP-IDF in VS Code |

## 5 · Go
| VO | Visual |
|---|---|
| z1 "First up: GPIO output." | the GPIO output card grows to fill the frame: "next: GPIO output → `gpio`"; caption `first up: GPIO output` |
