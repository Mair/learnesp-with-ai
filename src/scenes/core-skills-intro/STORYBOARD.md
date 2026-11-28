# Core skills intro: storyboard v1 (as built)

> **Built 29 Nov 2026** on the MacBook: voiced in `chatterbox:mair`, rendered to
> `out/2-core-skills/0-core-skills-intro.mp4` (3:03, 182.9 s). Scenes: want 0:00–0:38.7 ·
> what 0:38.7–0:51.4 · map 0:51.4–2:29.6 · needs 2:29.6–2:54.9 · go 2:54.9–3:02.9. The tables below
> are the script as built (`text`; the clone reads `say` where `timeline.ts` gives one).
> Re-voiced after the first plan: w3 ("you want it to" was heard "he wanted to" → "you want the
> board to"), m3 / m3c / z1 (`esp_err_t` said "E S P err T" came out "ESP-OT / ESP-AT / ESP-T" →
> "E S P error T"), m5 ("settings" heard "sittings" → a comma after "together"), m7 ("and the
> registry" heard "in the registry" → `say` "In Components, and the registry"). m8's `text` follows
> the voice ("your project settings"; the clone drops the 's).

- Slug `core-skills-intro`, composition `CoreSkillsIntro`, `NUMBER = 0`, `SECTION = '2-core-skills'`,
  output `out/2-core-skills/0-core-skills-intro.mp4`, stems `out/2-core-skills/0-core-skills-intro-stems/`.
  Narrated in the author's clone (`chatterbox:mair`, Turbo, `ref-2.wav`).
- Module 2's intro video, after Basic GPIO (`gpio-input`, then the planned `basic-gpio-build`). A
  **section intro** (`SCRIPT.md`, "Section intro"): want · what · map · needs · go. No call is
  pulled apart and no code of the module's topics is written out; the only code on screen is the
  Hello World `app_main` from Your first project (syntax-coloured, `highlightC`), and log lines,
  each from a real QEMU run (`lab/`, `FACTS.md` "Lab").
- **One want threads through:** the button and LED from Basic GPIO, grown: a short press switches
  the LED on or off, a long press makes it blink; the board says in the monitor what it saw; when
  something goes wrong it names the problem; and the code that tells a short press from a long one
  already exists (the registry's `espressif/button`, which really does use every skill on the map:
  `FACTS.md`). The map maps each skill back onto the want (level and tag on the "short press" line,
  the button's settings in a struct, your function run on a long press, the button component, how
  many messages the monitor shows) as examples of what the skill is, **not** as promises about what
  each video will build.
- None of the module's videos exists yet: the cards carry no slug, and each promise is a plain
  definition of the topic. No bench-camera card: the module's build is the only other part named
  (see the report). Nothing about later modules.
- Words defined on first use, each with a picture: monitor (re-said), core skills (a knife and a
  pan), module (re-said), logging, level, tag, esp_err_t, ESP_OK (re-said), error code, C primer,
  struct, pointer, memory, function (re-said), callback, component, registry, menuconfig, setting,
  build (the module part).

| # | Scene | Job |
|---|---|---|
| 1 | The want | the Basic GPIO bench: short press → LED on/off, long press → blink; the monitor shows what the board saw (real lines); a run with a mistake names the problem (`ESP_ERR_INVALID_ARG`); someone else's long-press code; no new parts |
| 2 | What it is | core skills = the everyday tools of ESP-IDF (five tiles); like a knife and a pan in a kitchen, used in every recipe |
| 3 | The map | a module in two parts: five theory videos and the build; a strip of six cards over a stage with one picture per skill |
| 4 | What you need | no new parts (the Basic GPIO bench), ESP-IDF in VS Code, what it builds on |
| 5 | Go | "First up: logging and esp_err_t" |

## 1 · The want (kicker `Core skills`)
| VO | Visual |
|---|---|
| w1 "Let's say you want more from the button and the LED you wired up in Basic GPIO: a short press switches the LED on or off, and a long press makes it blink." | the WROOM bench (LED + 220 Ω on GPIO 2, button on GPIO 18); on "short" the button is pressed briefly, the LED comes on, chip `short press → LED on / off`; on "long" the button is held while a ring fills around it (amber → green), then the LED blinks, chip `long press → it blinks` |
| w2 "And while it runs, you want the board to tell you what it saw, in the monitor, where you see what it prints." | the monitor panel (`monitor · shows what the board prints`) slides in on the right; from "tell" the presses replay on the bench and each real line appears with its press: `I (1601) button: ready…`, `short press: LED on`, `short press: LED off`, `W … press of 20 ms is too short, ignored`, `long press: LED blinking`; footnote `recorded in QEMU (ESP32 emulator) · the presses are simulated` |
| w3 "If something goes wrong, you want the board to name the problem, instead of just leaving the LED dark." | a dashed note `another run · the LED set up on GPIO 34 by mistake`; on "wrong" `E (1523) gpio: io_num=34 can only be input`, on "name" `E (1523) button: LED setup failed: ESP_ERR_INVALID_ARG`, the name boxed red, chip `↑ the problem, by name`; the LED is dark, chip `✗ LED dark` on "dark" |
| w4 "Telling a short press from a long one takes careful code, but someone has already written it, so you'd rather use theirs." | the monitor dims; a card slides in under it: a package, **someone else's code** · `tells a short press from a long one`; `✓ use theirs` on "theirs" |
| w5 "None of that needs a new part on the bench. It needs a few skills that almost every ESP-IDF program uses." | `✓ no new parts` over the bench on "part"; everything dims on "skills" |

## 2 · What it is (kicker `What core skills are`)
| VO | Visual |
|---|---|
| c1 "These are the core skills: the everyday tools of ESP-IDF." | **core skills** (hero gradient) on "core"; `the everyday tools of ESP-IDF` on "everyday"; five tiles, one after another from "tools": logging & error codes (I/W/E lines) · structs & pointers (a box and an arrow) · callbacks (`f()` and a return arrow) · components (a package) · settings (sliders) |
| c2 "They're like the knife and the pan in a kitchen: you learn to use them once, and then you use them in almost every recipe." | below the tiles: a knife and a pan, `kitchen basics`, on "knife"; three recipe cards (soup · omelette · stir-fry) appear from "learn"; on "recipe" a small knife and pan fly into each card in turn |

## 3 · The map (kicker `Core skills · the module`)
A strip of six cards along the top under two brackets, `1 · THEORY` (cards 1–5) and `2 · BUILD`
(card 6); each card lights when the VO names it, the current one glows. Under it, a stage that
crossfades to one picture per skill.

| VO | Visual |
|---|---|
| m1 "These videos make up a module, which is a group of videos on one topic, and this one is taught in two parts." | the strip appears (dim); stage: `module = a group of videos on one topic`, two blocks `1 · THEORY` and `2 · BUILD` (dim) |
| m2 "The first part is theory: five short animated videos, one skill each." | the `1 · THEORY` bracket and block light; the five skill icons drop into the block |
| m3 "In Logging and esp_err_t, logging means your program writes short messages about what it's doing, and you see them in the monitor." | card 1 lights; stage: `logging = your program writes short messages · you see them in the monitor`; the monitor with the five real lines (QEMU footnote), one by one from "messages" |
| m3b "Each message has a level, which says how serious it is, and a tag, which says which part of the program wrote it." | the line `I (2801) button: short press: LED on` pulled out big; on "level" the `I` is boxed, `I = the level: how serious it is` and `(2801) = ms since start`; on "serious" chips `E · error` (red) · `W · warning` (yellow) · `I · info` (green); on "tag" `button` is boxed, `button = the tag: which part wrote it` |
| m3c "And most ESP-IDF calls hand back a result, called an esp_err_t: ESP_OK when nothing went wrong, or an error code with a name, like ESP_ERR_INVALID_ARG." | `an ESP-IDF call` → `hands back` → `a result: esp_err_t` (coloured) on "result"; `ESP_OK` (green) `✓ nothing went wrong` on "nothing"; `ESP_ERR_INVALID_ARG` (red) `an error code with a name` on "name"; below, the two real E lines (`the LED set up on GPIO 34 by mistake`) |
| m4 "Then come two C primers, which are short lessons on the C language that ESP-IDF code is written in." | cards 2 and 3 glow together, `C primer:` lit in both titles; stage: a big **C**, `C primer = a short lesson on C`, `C = the language ESP-IDF code is written in`, and the Hello World `app_main` from Your first project, coloured |
| m5 "In Pointers and structs, a struct keeps a group of settings together, under one name, and a pointer tells a call where in memory to find them." | card 2; stage: the button's settings appear row by row on "struct" (`pin 18` · `pressed 0 (low)` · `long press 1500 ms`), a box closes round them on "together" (`struct = settings kept together under one name`), the name `button settings` on "name"; on "pointer" an arrow draws from `a call · sets up the button` to the box (`pointer = where it is in memory`); on "memory" a row of memory cells appears under it, the struct's three cells lit, dashed lines from the box down to them |
| m6 "In Callbacks, a callback is a function of yours, a named block of code, that you hand over, so other code can run it when something happens, like a long press." | card 3; stage: an amber card `your function · blinks the LED` (`function = a named block of code` on "function"); on "hand" it flies into the slot of `other code · the button code` (`callback = your function, handed over, run for you when something happens`); on "happens" the button is held, a ring fills; on "long" the card lights `▶ runs: blinks the LED` and an LED blinks |
| m7 "In Components and the registry, a component is a package of ready-made code that you add to your project, and the registry is Espressif's online catalogue of them." | card 4; stage: `ESP Component Registry · components.espressif.com` with six real names; on "package" `espressif/button` lights amber (`short and long presses`), `component = ready-made code you add to your project`; on "add" it flies into `your project` beside `main/ · your code`, `✓ added: ready-made code`; on the second "registry" the catalogue glows, `registry = Espressif's online catalogue of them` |
| m8 "In menuconfig, you change your project settings in a menu, without touching your code. A setting is a choice that gets built into your program, like how many messages the monitor shows." | card 5; stage: `menuconfig · Component config → Log → Log Level · Default log verbosity` with No output · Error · Warning · Info (the default, selected) · Debug · Verbose, on "menu"; `main.c · ✓ your code: not touched` on "touching"; `setting = a choice that gets built into your program` on "setting"; on "many" the selection glides from Info to Warning and the monitor beside it changes from the five lines (with Info) to the one warning line (with Warning, from the real run) |
| m9 "Then comes the build: you watch an AI agent write a small app from a prompt that uses these skills, and run it on the real board." | card 6 and the `2 · BUILD` bracket light; stage: `prompt` → **AI agent** (on "agent") → `main.c` filling with lines → the board with a blinking LED, `the real board` (on "board"); `build = you watch an AI agent write a small app from a prompt, then run it` (on "agent") |

## 4 · What you need (kicker `What you need`)
| VO | Visual |
|---|---|
| n1 "For this module, you don't need any new parts: just your board and its USB cable, and the button and LED from Basic GPIO, on the breadboard." | `✓ no new parts` on "new"; the parts on their words: ESP32 board · USB cable · push button · LED · 220 Ω resistor · breadboard · wires; `the bench from Basic GPIO` on "Basic" |
| n2 "On your computer, you need ESP-IDF in VS Code, which you installed in the Setup module." | `ESP-IDF in VS Code · installed in the Setup module` and three tiles: build (your code → a program) · flash (copied onto the board) · monitor (shows what it prints) |
| n3 "And it builds on what you've done so far: making a pin an output, reading a button, and printing with printf." | a checklist ticks on its words: make a pin an output (GPIO output) · read a button (GPIO input) · print with printf (Your first project) |

## 5 · Go
| VO | Visual |
|---|---|
| z1 "First up: logging and esp_err_t." | **First up**; card 01 **Logging and esp_err_t** grows: `messages with a level and a tag in the monitor · errors with a name`, three real lines (I green, W yellow, then a dashed `another run · the LED set up on GPIO 34 by mistake` and the E line in red), `recorded in QEMU (ESP32 emulator)`; `next: Logging and esp_err_t`; caption `first up: logging and esp_err_t` |
