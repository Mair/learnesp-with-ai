# menuconfig — storyboard v1 (as built)

> **Built 29 Nov 2026** on the MacBook: voiced in `chatterbox:mair`, rendered to
> `out/2-core-skills/5-menuconfig.mp4` (8:53, 533.5 s). Scenes: problem 0:00–0:52.6 · answer –1:41.6 ·
> open –2:28.5 · loglevel –2:49.4 · sdkconfig –4:02.5 · flash –4:41.0 · own –5:32.6 · use –6:25.8 ·
> component –6:58.6 · defaults –7:44.3 · mistakes –8:30.7 · payoff –8:53.5. The tables below are the
> script as built (`text`; the clone reads `say` where `timeline.ts` gives one).
> Re-voiced after the first plan: p4 ("nineteen" heard "9 team" → "G P I O, nineteen."), a4 (the clone
> said "the setting" → `say` "And a setting, is …"), a6 ("set" heard "sit" → a colon), o5 ("S saves. Q
> quits" heard "ISSAVES, CUE, QUITS" → "The S key saves. The Q key quits"), s2 (shortened: the level's
> number is shown in sdkconfig.h instead), d4 ("build" heard "bill", then "yet" / "keep in git" heard "Git" /
> "keeping Git" → "no S D K config file, …", "to keep, in git, along with your code"); after the first
> render's transcript: a4 again ("a design" → `say` "Your code, is the design."), k5 ("lets" heard "that's" →
> "range only allows …"), x3 ("free R-T-O-S" heard "free RTO" → the house spelling "Free R-TOS").
> s8's `text` follows the voice ("are printed").

> **Checks:** `npx tsc --noEmit` clean; every cue word found (`CUE_CHECK=1`); stills read at every line
> end (61) plus re-shoots after each fix (the footer keys scaled to the window, the car example laid out
> in rows, the s run's own start-up lines, bigger monitors); the audio build fits every line (`ok`);
> levels like the components video (music −36.8 dB mean, SFX peaks −7.1 dB); the render transcribed with
> faster-whisper medium.en and compared line by line: every word matches apart from letter spellings and
> digits (`G P I O` → "GPIO4", "S D K config" → "SDK config", numbers as digits), homophones
> ("project's" → "project", "two" → "to"), and Whisper's own spellings ("def config" → "diffconfig",
> "esptool" → "ESPito", "define" → "defined" in s5, heard "define" in its own clip). Frames grabbed at
> 8 times and compared with the stills.

- Slug `menuconfig`, composition `Menuconfig`, `NUMBER = 5`, `SECTION = '2-core-skills'`, output
  `out/2-core-skills/5-menuconfig.mp4`, stems `out/2-core-skills/5-menuconfig-stems/`. Narrated in the
  author's clone (`chatterbox:mair`).
- Module 2 (Core skills), video 5, after `components` (the espressif/button program, `toggle` / `blink`,
  `.long_press_time = 1000`, `#define LED GPIO_NUM_2`, `#define BUTTON GPIO_NUM_18`). Next up:
  "FreeRTOS essentials" (module 3's intro).
- **Delivers the intro's map card** (core-skills-intro m8): "In menuconfig, you change your project
  settings in a menu, without touching your code. A setting is a choice that gets built into your
  program, like how many messages the monitor shows." — a4 and a7 use those words; the log level is the
  first setting changed (the intro's own example, the same menu path).
- **The problem arc:** a friend's board has its LED on GPIO 4 and the button on GPIO 19 → the obvious
  first try (they edit the two `#define`s in main.c; run p1 ✓) → ✗ they changed your code, and your
  next version undoes it → the answer: settings, built in, picked in a menu (a car's order sheet vs its
  radio) → menuconfig: open it, move around, change the log level (the intro's example), what saving
  writes (sdkconfig, CONFIG_ names, `# default:`), what the build makes (sdkconfig.h) → the run (w) and
  the radio's limit (s) → the flash size (chips-and-boards' 2 MB; run f) → your own settings
  (Kconfig.projbuild, line by line) → main.c uses CONFIG_LED_GPIO; the friend types 4 and 19 (34 is
  refused); run k1 ✓, main.c untouched → a component's settings (IoT Button long press: struct wins,
  `{ 0 }` → the menu's 1500, run l0; 1000 in the menu, run l1) → sdkconfig.defaults (save-defconfig,
  run z) → three mistakes (hand edit undone: e2; CONFIG_ typo: k2; saving isn't building) → payoff.
- **Real-world example with a picture, before the menu:** ordering a car — one design for everyone, an
  order sheet per buyer (colour), the factory builds each car with its sheet; the radio you turn while
  driving. Design = your code, order sheet = settings (menuconfig), factory = the build, radio =
  `esp_log_level_set`.
- **The menu** is an animated recreation of esp-idf-kconfig 3.12's Textual menuconfig (what
  `idf.py menuconfig` opens in v6.1), drawn from real headless screenshots (`lab/screens/*.txt`):
  title, orange path bar, rows with values in brackets, `--->`, `(default value)`, the blue highlight,
  the footer keys. No screen recording.
- Words defined on first use, each with a picture or a label: setting (the intro's words), menuconfig,
  order sheet / factory / radio, ESP-IDF terminal (re-said), SDK Configuration Editor, `--->`, sdkconfig,
  `CONFIG_` name, `# default:`, header / `sdkconfig.h` (re-said), `#define`, bootloader (label only),
  Kconfig.projbuild, menu / endmenu, config, int, range, default, help, `{ 0 }`, sdkconfig.defaults,
  save-defconfig, git (re-said). One word per idea: **setting**, **menu**, **build**.
- Every log line, build error, menu screen and file excerpt is from the lab (`FACTS.md`). Log panels:
  `recorded in QEMU (ESP32 emulator) · presses simulated`.
- Not on screen (teach driving, not the engine): Kconfig grammar beyond the six keywords, kconfgen,
  sdkconfig.cmake / json, the defaults policy, how CMake tracks sdkconfig.h, `Maximum log verbosity`.

| # | Scene | Shot | Job |
|---|---|---|---|
| 1 | problem | Split (main.c + views) | the want (two boards); first try: edit the defines, run ✓; next version undoes it ✗; "?" |
| 2 | answer | Stage | the car: design, order sheets, factory, radio → setting, build, esp_log_level_set, menuconfig (hero) |
| 3 | open | Stage | `idf.py menuconfig` / SDK Configuration Editor; the top menu; arrows, Enter, Esc, `--->`; S, Q, / |
| 4 | loglevel | Stage (menu) | Component config → Log → Log Level → Default log verbosity: Info → Warning; S saves |
| 5 | sdkconfig | Stage | sdkconfig (3,774 lines, DO NOT EDIT), CONFIG_ names, `# default:`, FREERTOS_HZ; sdkconfig.h; run w; run s (the radio); back to Info |
| 6 | flash | Stage | the warning left; 2 MB default; Serial flasher config → Flash size → 4 MB; run f |
| 7 | own | Split (Kconfig.projbuild + views) | the file, line by line: menu, config, int + prompt, range, default, help; the menu it makes |
| 8 | use | Split (main.c + views) | `#define LED CONFIG_LED_GPIO`, `#include "sdkconfig.h"`; the friend's menu: 4, 19, 34 refused; run k1 ✓ |
| 9 | component | Stage | IoT Button: long press 1500; struct 1000 wins; `{ 0 }` → 1.5 s (l0); 1000 in the menu → 1 s (l1) |
| 10 | defaults | Stage | delete sdkconfig → all defaults; sdkconfig.defaults; save-defconfig (real file); a fresh copy (z); keep it in git |
| 11 | mistakes | Stage | hand edit undone (e2); CONFIG_LED_GIPO (k2); Flash sends the last build |
| 12 | payoff | payoff | "That's menuconfig." + recap; Next up: FreeRTOS essentials |

## Per line (VO and what each view shows)

## 1 · problem (kicker `menuconfig`) · 0:00–0:52.6 · Split (main.c + views)
| VO | Visual |
|---|---|
| p1 "Let's say a friend wants to run your button program from the components video. But on their board, the LED is on GPIO 4, and the button is on GPIO 19." | code: main.c from the components video (blocks folded), `#define LED GPIO_NUM_2` / `BUTTON GPIO_NUM_18`; view: two drawn boards, `your board · LED GPIO 2 · button GPIO 18`, `your friend's board` on "friend", its pins `GPIO 4` / `GPIO 19` on the words, ringed |
| p2 "To show which pins it uses, the program now logs them, as the first line of app_main." | mark `← new: logs the pins` (green) on the ESP_LOGI line; view: the monitor with the real line `I (1552) button: LED on GPIO 2, button on GPIO 18` (lab p0) |
| p3 "The obvious first try is for your friend to open main.c, and change the two pin numbers, to four and nineteen." | the code panel becomes `your friend's copy`: `GPIO_NUM_4` / `GPIO_NUM_19` (amber) marked `their edit` on "change"; view: the two lines big, the friend's board |
| p4 "On their board, that works. The first line says LED on GPIO 4, button on GPIO 19, and the presses arrive." | view (lab p1, presses simulated): `I (1526) button: LED on GPIO 4, button on GPIO 19` … `short press: LED 1` … `long press: blink`, the board's LED following each press; ✓ `it works on their board` on "works" |
| p5 "But they had to change your code. And when you send them your next version, its main.c says two and eighteen again. So their LED stays dark, until they make the same edit again." | ✗ `they had to change your code` on "your"; a card `main/main.c · your next version` slides in, its two lines turn red on "again" (and in the code panel: `your next version` / `2 and 18 again`); the real line `I (1552) … LED on GPIO 2, button on GPIO 18`; ✗ `their LED stays dark` on "dark"; `… until they make the same edit again` |
| p6 "So how can each board choose its own pins, without anyone touching main.c?" | a big amber `?` and the question |

## 2 · answer (kicker `The answer · settings`) · 0:52.6–1:41.6 · Stage
| VO | Visual |
|---|---|
| a1 "Think of ordering a car. Everyone gets the same design, but each buyer ticks their own options on an order sheet, like the colour." | a blueprint `THE DESIGN · the same for everyone` on "design"; two order sheets (`yours`, `your friend's`), `colour: ☑ red` on "ticks", `☑ blue` on "colour" |
| a2 "The factory builds each car with the options on its sheet. To change an option, the car has to go back through the factory." | the factory appears on "factory", the sheets slide into it and the design's dashed line joins it; a red car and a blue car roll out on "sheet" (`yours` / `your friend's`); a dashed amber loop from the blue car back to the factory, `change an option → back through the factory`, on "back" |
| a3 "The radio is different: you turn it up or down while you drive." | a car radio (`FM 98.5`), its knob turning from "drive"; `the radio: turned while you drive` |
| a4 "ESP-IDF works the same way. Your code is the design, and a setting is a choice that gets built into your program, like an option on the sheet." | rows: `the design, the same for everyone → your code · main.c` on "code"; `an option on the order sheet → a setting` on "setting"; `setting = a choice that gets built into your program` (the intro's words) on "built" |
| a5 "The build is the factory, so a new setting needs a new build." | `the factory → the build · a new setting needs a new build` |
| a6 "esp_log_level_set, from the logging video, is like the radio. It changes a level while the program runs." | `the radio, turned while you drive → esp_log_level_set()`, `changes a level while the program runs` on "runs" |
| a7 "And menuconfig is the order sheet. You change your project's settings in a menu, without touching your code." | **menuconfig** (hero) on "menu"; `= the order sheet: you change your project's settings in a menu,` on "order"; `without touching your code` (amber) on "touching" |

## 3 · open (kicker `Opening menuconfig`) · 1:41.6–2:28.5 · Stage
| VO | Visual |
|---|---|
| o1 "There are two ways to open it. In an ESP-IDF terminal, in your project folder, you type idf.py menuconfig." | `1 · in a terminal`: `ESP-IDF terminal · button_project`, `$ idf.py menuconfig` types on "type"; `the ESP-IDF terminal, opened in your project folder` |
| o2 "Or, in VS Code, you run the command ESP-IDF: SDK Configuration Editor, which shows the same settings in a page of its own." | `2 · in VS Code`: a command palette, `> ESP-IDF: SDK Configuration Editor (Menuconfig)` types on "command", the entry highlights; `the same settings, in a page of its own` on "same" |
| o3 "Either way, you get a menu of every setting in the project: ESP-IDF's own, and your components'." | the menu, recreated from the real screen (lab/screens/top0.txt): window title `Espressif IoT Development Framework Configuration`, orange `(Top)`, the ten rows, the footer keys; notes `every setting in the project:` · `● ESP-IDF's own` · `● your components' (in Component config)` |
| o4 "The arrow keys move the highlight, Enter opens a menu, and Escape goes back. An arrow after a name means there's a menu inside." | the highlight glides down to `Serial flasher config` on "arrow"; on "Enter" its menu opens (`(Top) > Serial flasher config`, lab/screens/flasher.txt); on "Escape" back to the top; the row ringed on the second "arrow"; legend `↑ ↓ move the highlight · Enter opens a menu · Esc goes back · ---> a menu inside` |
| o5 "Along the bottom are the other keys. The S key saves. The Q key quits, and asks first if there's anything unsaved. And slash searches for a setting by name." | footer keys `s`, `q`, `/` light on their words; legend `s saves · q quits (asks if unsaved) · / searches for a setting` |

## 4 · loglevel (kicker `A setting you've met · the log level`) · 2:28.5–2:49.4 · Stage (the menu)
| VO | Visual |
|---|---|
| l1 "Let's change a setting you've already met: how many messages the monitor shows. Open Component config, then Log, then Log Level." | the walk, on the words: `Component config` (its 75 menus, shortened with `… (54 more menus)`) → `Log` → `Log Level`; the path bar grows `(Top) > Component config > Log > Log Level`; the steps listed at the right |
| l2 "Default log verbosity says Info, the default from the logging video. Open it, and the six levels are there, with Info picked." | the row `Default log verbosity (Info) (default value)  --->` ringed on "Info"; on "open" its choice list: `( ) No output` … `(X) Info (default selection)` … `( ) Verbose`; `(X) = the one picked` |
| l3 "Pick Warning, and press S to save." | the highlight to `( ) Warning`; Enter → `Default log verbosity (Warning)  --->` (no "(default value)"); `s` lights; the toast `Configuration saved to '…/button_project/sdkconfig'` |

## 5 · sdkconfig (kicker `What saving does · sdkconfig`) · 2:49.4–4:02.5 · Stage
| VO | Visual |
|---|---|
| s1 "Saving writes one file in your project folder, called sdkconfig. It holds every setting in the project, almost four thousand lines of them." | the project tree, `sdkconfig` lit `every setting`; its first lines (`# Automatically generated file. DO NOT EDIT.` …); `3,774 lines` on "almost" |
| s2 "Each setting has a name that starts with CONFIG. The one you picked is now CONFIG_LOG_DEFAULT_LEVEL_WARN, set to y, for yes." | the real Log Level part after saving (`# CONFIG_LOG_DEFAULT_LEVEL_NONE is not set` … `CONFIG_LOG_DEFAULT_LEVEL_WARN=y` amber …); `your pick: y = yes`; `every setting has a name that starts with CONFIG_` |
| s3 "A line that says default, above a setting, means it still has its default value. The settings you changed have no such line." | the `# default:` line marked `still its default`; the WARN line marked `you changed it: no # default: line` (green) |
| s4 "The hundred ticks a second from the GPIO video are in here too, as CONFIG_FREERTOS_HZ." | `# default:` / `CONFIG_FREERTOS_HZ=100` (amber), `← 100 ticks a second (the GPIO video): 1 tick = 10 ms` |
| s5 "When you build, ESP-IDF turns sdkconfig into a header, sdkconfig.h, with one define per setting, which your code can use." | `sdkconfig` → `idf.py build` → `build/config/sdkconfig.h · a header, made by the build` (its real head, `#define CONFIG_FREERTOS_HZ 100`, `#define CONFIG_LOG_DEFAULT_LEVEL 2` marked `one #define per setting · Warning = level 2`); `#define gives a name to a value` · `and your code can use the name` |
| s6 "So let's build, flash, and look at the monitor." | two monitors (lab p0 / lab w): `before · Info`: a folded `▸ 31 boot lines: the chip’s ROM, then the bootloader, which starts your program (it has its own log setting)`, then the 21 real start-up lines, the W line, main_task, your lines and presses |
| s7 "With Warning, the program's start-up lines are gone, and so are your presses, because they're info lines. Only one warning is left." | `now · Warning`: the same fold, then only `W (1504) spi_flash: Detected size(4096k) larger than …`; ✓ `the program's start-up lines: gone` · ✗ `your presses: gone too (they're info lines)` · `only one line left: a warning` |
| s8 "esp_log_level_set can't do that. Called first thing in app_main, it only starts once app_main runs, after the start-up lines are printed." | the monitor of lab s (`esp_log_level_set("*", ESP_LOG_WARN)` as app_main's first line): every start-up line, the W line, `main_task: Calling app_main()`, then nothing; ✗ `it starts once app_main runs` · ✗ `the start-up lines have already printed` · `the setting is built in, so it counts from the first line` |
| s9 "So put the level back to Info for now, to see your presses again." | pill `Default log verbosity → Info (for now)` |

## 6 · flash (kicker `A setting you've met · the flash size`) · 4:02.5–4:41.0 · Stage
| VO | Visual |
|---|---|
| f1 "The warning that's left is one you've seen before: the chip has more flash than the project says it has." | the W line big, `4096k` (magenta) and `2048k` (amber) boxed; `4096k = 4 MB · the flash the chip really has`, `2048k = 2 MB · what the project says it has`; two bars (the project's half as long, `half of it unused`); `you've met it before: a new project assumes 2 MB (chips and boards)` |
| f2 "As in chips and boards, a new project assumes two megabytes of flash, whatever the board has. The size is a setting, under Serial flasher config, Flash size." | the menu walk: `Serial flasher config` → its rows, `Flash size (2 MB) (default value)  --->` ringed; notes `a new project: 2 MB, whatever the board has`, `Serial flasher config → Flash size` |
| f3 "Pick the size your board has, which esptool flash-id told you in chips and boards. In QEMU, the emulator these runs come from, the flash is four megabytes." | the choice list `( ) 1 MB` · `(X) 2 MB (default selection)` · `( ) 4 MB` …; the highlight to 4 MB; back to `Flash size (4 MB)  --->`; notes `your board: the size python -m esptool flash-id found (chips and boards)`, `QEMU, the emulator these runs come from: 4 MB` |
| f4 "Save, build, and run again. The warning is gone, and the start of the log now says the flash size is four megabytes." | before / now monitors (lab p0 / lab f): `I (741) boot.esp32: SPI Flash Size : 2MB` … W line vs `I (729) boot.esp32: SPI Flash Size : 4MB` … no W; ✓ `no warning` · ✓ `SPI Flash Size : 4MB` |

## 7 · own (kicker `Your own settings · Kconfig.projbuild`) · 4:41.0–5:32.6 · Split (Kconfig.projbuild + views)
| VO | Visual |
|---|---|
| k1 "Now, your friend's pins. You can add settings of your own to the same menu, with one file in the main folder, called Kconfig.projbuild." | tree `button_project/main/` gains `Kconfig.projbuild` (amber, `new: your own settings`); the code panel shows the whole file (coloured: keywords purple, names blue, prompts beige, help text muted) |
| k2 "menu and endmenu make a menu called Button project, at the top level of menuconfig." | marks `← a menu` / `← its end`; view: the top menu (lab/screens/top.txt) with `Button project  --->` between Partition Table and Compiler options, ringed on "project" |
| k3 "Each config line adds one setting. LED_GPIO is its name, and in your code, it becomes CONFIG_LED_GPIO." | mark `← one setting: its name`; view: `config LED_GPIO` → `sdkconfig: CONFIG_LED_GPIO=2` → `sdkconfig.h · what your code uses: #define CONFIG_LED_GPIO 2` |
| k4 "int means a whole number, and the words after it are what the menu shows: LED GPIO number." | mark `← a whole number · what the menu shows`; view: `(Top) > Button project` with `(2) LED GPIO number (default value)` ringed; `int = a whole number · "LED GPIO number" = what the menu shows` |
| k5 "range only allows zero to thirty-three, because pins thirty-four and up can only be inputs. And default is the value until someone changes it: two." | marks `← only 0 … 33`, `← until someone changes it`; the input box `LED GPIO number (int) · Range: from 0 to 33`; `range 0 33: GPIO 34–39 can only be inputs (and have no pull-up)`; `default 2 → (2) … (default value) until someone changes it` |
| k6 "help is the text you see when you press the question mark on a setting. The button gets the same kind of block, with a default of eighteen." | mark `← the text behind ?`; view: `Symbol information` (lab/screens/infoled.txt): `Name: LED_GPIO · Prompt: LED GPIO number · Type: int · Value: '2' · Help: The GPIO pin your LED is wired to. · Default: - 2`, the help line ringed; marks on the button block, `default 18` |

## 8 · use (kicker `Using your settings · CONFIG_LED_GPIO`) · 5:32.6–6:25.8 · Split (main.c + views)
| VO | Visual |
|---|---|
| u1 "In main.c, the two pin numbers become the two settings. LED is CONFIG_LED_GPIO, and BUTTON is CONFIG_BUTTON_GPIO." | code mutation: `#define LED    CONFIG_LED_GPIO`, `#define BUTTON CONFIG_BUTTON_GPIO` (amber, `← a setting`); view: `before` (struck red, on each word) / `now · the settings` |
| u2 "The settings come from sdkconfig.h, so main.c includes it at the top." | `#include "sdkconfig.h"` types in at the top, `← where CONFIG_ names come from` (green); view: `the CONFIG_ names come from sdkconfig.h, which the build writes` |
| u3 "Now your friend opens menuconfig, goes into Button project, and types four for the LED, and nineteen for the button." | the friend's menu: `Button project` → the input box `LED GPIO number (int) · Range: from 0 to 33` with `4` → `(4) LED GPIO number`; then `19` → `(19) Button GPIO number` (lab/screens led4, btn19); `(4) LED · (19) button · no "(default value)": their own choice` |
| u4 "If they type thirty-four by mistake, the menu says thirty-four is outside the range zero to thirty-three, and keeps the old value." | the box with `34`, then the real dialog `Invalid value / 34 is outside the range 0 to 33 / Press any key to continue.` on "says"; ✓ `the old value stays: (4)` on "keeps" |
| u5 "They save, build and run, and the first line says LED on GPIO 4, button on GPIO 19. main.c hasn't changed at all." | the run (lab k1, presses simulated): `I (1504) button: LED on GPIO 4, button on GPIO 19` … the presses, the board's LED following; ✓ `LED on GPIO 4, button on GPIO 19` · ✓ `main.c hasn't changed` (the code panel's two lines marked `unchanged`) |
| u6 "And your next version can't undo it, because the pins live in their sdkconfig, not in main.c." | ✓ `the pins live in their sdkconfig` |

## 9 · component (kicker `A component's settings · IoT Button`) · 6:25.8–6:58.6 · Stage
| VO | Visual |
|---|---|
| c1 "Components bring settings too. Under Component config, the button component from the last video has a menu called IoT Button." | the walk `Component config` → `IoT Button` (lab/screens/iot.txt, its 8 rows); notes `components bring settings too` · `Component config → IoT Button` · `espressif/button, from the components video` |
| c2 "Its long press time is fifteen hundred milliseconds, unless your code says otherwise. Your struct says a thousand, so a thousand wins." | `(1500) BUTTON LONG PRESS TIME (MS) (default value)` ringed, `1500 ms: when your code doesn't say`; `button_config_t btn_cfg = { .long_press_time = 1000 };` (1000 amber); ✓ `your struct says 1000, so 1000 wins` |
| c3 "Leave it out of the struct, with every field set to zero, and the long press waits for the menu's fifteen hundred." | `button_config_t btn_cfg = { 0 };`, `{ 0 } = every field set to zero, so the time comes from the menu`; a time line: `button held (2 s)` grows, the long press lands `1.5 s into the hold` (lab l0: `I (6025) button: long press: blink`) |
| c4 "Set it to a thousand in the menu instead, and the long press is back to one second, with the time kept out of your code." | the row becomes `(1000) BUTTON LONG PRESS TIME (MS)`; ✓ `the time is out of your code: it's a setting now`; the time line: `1.0 s into the hold` (lab l1: `I (5536) …`) |

## 10 · defaults (kicker `Settings to keep · sdkconfig.defaults`) · 6:58.6–7:44.3 · Stage
| VO | Visual |
|---|---|
| d1 "Your settings live in sdkconfig, in this one copy of the project. Delete it, and the next build makes a new one, with every setting back at its default." | the tree, `sdkconfig` lit `your settings` (`CONFIG_ESPTOOLPY_FLASHSIZE_4MB=y`, `CONFIG_BUTTON_LONG_PRESS_TIME_MS=1000`); on "delete" struck, `deleted`; `sdkconfig · made by the next build`: `# default: CONFIG_ESPTOOLPY_FLASHSIZE_2MB=y`, `# default: CONFIG_BUTTON_LONG_PRESS_TIME_MS=1500`; ✗ `every setting back at its default` |
| d2 "For the settings every copy should start with, there is a second, short file next to it, called sdkconfig.defaults." | `sdkconfig.defaults` appears beside `sdkconfig` (amber, `what every copy starts with`) |
| d3 "You don't have to write it yourself. Run idf.py save-defconfig, and it writes only the settings you changed. Here, that's the flash size and the long press time." | terminal `$ idf.py save-defconfig` + its real output; the real file (lab d): the two header lines, `CONFIG_ESPTOOLPY_FLASHSIZE_4MB=y` `← the flash size`, `CONFIG_BUTTON_LONG_PRESS_TIME_MS=1000` `← the long press time` |
| d4 "When there's no sdkconfig, the build starts from these lines. So a fresh copy gets four megabytes, and one second. That's the file to keep in git, along with your code." | `no sdkconfig → the build starts from sdkconfig.defaults`; the new sdkconfig's two lines; the run of a fresh copy (lab z): `I (735) boot.esp32: SPI Flash Size : 4MB`, `I (5568) button: long press: blink`; ✓ `4 MB of flash` · ✓ `long press 1.0 s into the hold` · ✓ `keep sdkconfig.defaults in git, with your code`; a flow `sdkconfig.defaults (in git, with your code) → idf.py build (no sdkconfig there) → sdkconfig (this copy: every setting)` |

## 11 · mistakes (kicker `Mistakes people make`) · 7:44.3–8:30.7 · Stage
| VO | Visual |
|---|---|
| m1 "Three mistakes people make. First, editing sdkconfig by hand. Change the level's number from three to two, and build. The build quietly puts it back to three." | sdkconfig (lab e2): `CONFIG_LOG_DEFAULT_LEVEL_INFO=y` … `CONFIG_LOG_DEFAULT_LEVEL=3` → `=2` (amber, `edited by hand: 2`) on "change"; `idf.py build` → `NOTE: Status: Finished successfully`; the line back to `=3` (red, `put back: 3`) on "back"; ✗ `the build quietly put it back: no error, no warning` |
| m2 "That number follows the choice above it. That's why the file's first line says do not edit. Change settings in the menu, not in the file." | `← the choice: Info` on "follows", `the number follows the choice above it: Info → 3`; `# Automatically generated file. DO NOT EDIT.` marked `do not edit`; ✓ `change settings in the menu, not in the file` |
| m3 "Second, a typo in a setting's name. Write CONFIG_LED_GIPO, and the build stops: undeclared, did you mean CONFIG_LED_GPIO?" | `#define LED    CONFIG_LED_GIPO` (red); the real error (lab k2): `…/main/main.c:9:16: error: 'CONFIG_LED_GIPO' undeclared (first use in this function); did you mean 'CONFIG_LED_GPIO'?` + source line + caret; the fix in green |
| m4 "And third, saving isn't building. In VS Code, the Flash button sends your last build. So after you change a setting, build first, and then flash." | `s save → Flash (sends the last build)` with the old build's line `I (1541) button: LED on GPIO 2, button on GPIO 18` (lab k0) `the board · still the old build`; then `s save → Build → Flash` ✓ `the new setting reaches the board` |

## 12 · payoff · 8:30.7–8:53.5
| VO | Visual |
|---|---|
| x1 "So, a setting is a choice that's built into your program. You pick it in menuconfig, it's saved in sdkconfig, and your code reads it as a CONFIG name, after a build." | `a setting:` · `pick it in menuconfig,` · `saved in sdkconfig,` · `read as CONFIG_…, after a build.` on their words |
| x2 "That's menuconfig." | **That's menuconfig.** (hero); recap rows: `idf.py menuconfig → the menu · s saves` · `sdkconfig → every setting · change it in the menu` · `main/Kconfig.projbuild → your own settings` · `#define LED CONFIG_LED_GPIO → a setting in your code, after a build` · `sdkconfig.defaults → what every copy starts with · keep it in git` |
| x3 "Next up: FreeRTOS essentials." | `Next up: FreeRTOS essentials` |
