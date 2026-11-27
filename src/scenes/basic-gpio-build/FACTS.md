# basic-gpio-build: facts

**ESP-IDF reference: tag `v6.0.2`** (raw files from
`https://raw.githubusercontent.com/espressif/esp-idf/v6.0.2/<path>`, read 28 Nov 2026; line
numbers are v6.0.2). The take's sandbox runs **ESP-IDF v6.1.0** (install-pi's home; `first-project`
and `install-pi` FACTS), which is what the status bar, the build and the monitor will show.

**Tools, copied from the reference takes: to confirm on the recording machine** (read them off
the take: the status bar, Help → About, `pi --version`):
- VS Code **1.145.0** (Linux), at `/usr/share/code/code` (`first-project/FACTS.md`)
- ESP-IDF extension **2.3.0** (`capture/lib/stage.ts` `EXTENSIONS`; `first-project`, `install-pi`)
- Pi `@earendil-works/pi-coding-agent` **1.6.1**, model **claude-opus-5-5** (`install-pi/FACTS.md`, take B)
- The board: an **ESP32-S3** (QFN56) rev v0.1, 8 MB embedded PSRAM, 16 MB flash (N16R8), on its
  UART port (CH343, `/dev/ttyACM0` in install-pi take C; `esptool chip-id` MAC f4:12:fa:e2:29:38)
  (`install-pi/FACTS.md`). Wired for this video: an LED + 220 Ω on **GPIO 2**, a push-button
  from **GPIO 18** to GND, as in `gpio` / `gpio-input` (to confirm on the bench: the author wires it).

**The take is a source** (once it exists): `take.json` events, `mainc1` / `mainc2`, `prompt1` /
`prompt2`, `presses`. Facts marked *from the take* are open until then.

## The lab (`lab/`): the program we expect Pi to write

`lab/main/main_step1.c` (after prompt 1) and `lab/main/main.c` (after prompt 2); `lab/CMakeLists.txt`
is the empty-project template's with `project(button_led)`; `lab/main/CMakeLists.txt` picks the file
(`-DLAB_STEP=1`), where the take's is the template's one line. Built here (macOS, 28 Nov 2026) with
**ESP-IDF v6.1** (`~/.espressif/v6.1/esp-idf`, `git describe` → `v6.1`; v6.0.2 is not installed on
this machine), out of tree, default config:

| Build | Result |
|---|---|
| `idf.py -B /tmp/bgblab/s2 -DIDF_TARGET=esp32s3 build` (main.c) | ok, no warnings in main; `button_led.bin` 0x2ac40 bytes |
| `idf.py -B /tmp/bgblab/s1 -DIDF_TARGET=esp32s3 -DLAB_STEP=1 build` (main_step1.c) | ok; 0x2ab80 bytes |
| `idf.py -B /tmp/bgblab/e2 -DIDF_TARGET=esp32 build` | ok; 0x24580 bytes |
| `idf.py -B /tmp/bgblab/e1 -DIDF_TARGET=esp32 -DLAB_STEP=1 build` | ok; 0x244d0 bytes |

Not run: there is no button in QEMU (`gpio-input/FACTS.md`), and the monitor lines come from the
board in the take. Re-build against v6.0.2 on a machine that has it if a reviewer wants the tag
exact; nothing in the program changed between v6.0.2 and v6.1 that it uses (the five prototypes
below are the same in both: checked `gpio.h` in the local v6.1 against the v6.0.2 raw file).

## Claims in the VO / on screen

| Line | Claim | Source |
|---|---|---|
| i2 | The GPIO output video switched an LED; the GPIO input video read a button | `src/scenes/gpio/STORYBOARD.md` v4 (p1, b1); `src/scenes/gpio-input/STORYBOARD.md` v4 (p1, d1) |
| b1 | LED on GPIO 2 through 220 Ω; button from GPIO 18 to ground, "just as in those two videos" | `gpio` c1b/c1d; `gpio-input` c1; bench (to confirm) |
| b2 | The board's chip is an ESP32-S3, the chip of the first project video | `first-project/FACTS.md` header; `install-pi/FACTS.md` takes B/C |
| b2 | GPIO 2 and GPIO 18 work the same way on the S3: neither is a strapping, flash/PSRAM or USB pin there | v6.0.2 `docs/en/api-reference/peripherals/gpio/esp32s3.inc` table (GPIO2, GPIO18: no comment) and notes l.252–254 (strapping: 0, 3, 45, 46; SPI0/1: 26–32, and 33–37 with octal PSRAM; USB-JTAG: 19, 20); `soc/esp32s3/include/soc/soc_caps.h` l.188–190 (every valid GPIO can be an output) |
| b2 | "the code is exactly the same" | the lab builds unchanged for `esp32` and `esp32s3` (table above); `gpio-input`'s program uses the same pins and calls |
| b2 | "only where the pins sit on the board is different" | board-specific; the theory videos used an ESP32-WROOM-32E (GPIO 2 = module pin 24, `gpio` r2), this board an S3 module |
| v1 | A new empty project; chip and port picked as in first-project | the take makes `esp32/button_led` from install-pi's `hello_world` (made with `ESP-IDF: Create New Empty Project`, chip `esp32s3`, port picked: `first-project` take) with the template's `main.c` back in (`basic-gpio-build.ts` pre-roll). **Not shown on camera**: the VO says it was made off camera |
| v2 | The empty project's main.c: `#include <stdio.h>` and an empty `void app_main(void)` | `first-project/FACTS.md` claim 5 (extension `templates/template-app/`); take `empty` |
| t1 | Ctrl+` opens a terminal | `install-pi` take A (`term`); take `term-key` → `term` |
| t2 | Maximize Panel | `install-pi-code.ts` (`aria-label="Maximize Panel"`); take `max-click` |
| t3 | `pi` starts Pi | `install-pi/FACTS.md` (`term2`, `pi-up`); take `pi-up` |
| p1b, q1b | The prompts, word for word | `basic-gpio-build.ts` `PROMPT1`, `PROMPT2`; *from the take*: `take.json` `prompt1`, `prompt2` |
| p1a | An agent can write the same program in many ways (e.g. `gpio_config` with a struct, `ESP_LOGI`) | `gpio.h` v6.0.2 l.60 (`gpio_config`) is an alternative setup call; the course teaches the separate calls (`gpio-input` "Decisions" 3) and `ESP_LOGI` only in Core skills (`gpio-input` v4 findings, Count e2) |
| w1–w3, w4 | What Pi does and says | *from the take*: `p1-done`, `p2-done` text |
| e1 | `#define LED GPIO_NUM_2` / `#define BUTTON GPIO_NUM_18`: names for the pins, as in the GPIO videos | `gpio` r1b (`NameView`); `gpio-input` r1; `lab/main/main_step1.c` l.6–7; *from the take* `mainc1` |
| e2 | `gpio_reset_pin(LED)` + `gpio_set_direction(LED, GPIO_MODE_OUTPUT)`: reset, then output | `gpio` r4, s1–s2; `gpio.h` l.71, l.161 |
| e3 | `gpio_reset_pin(BUTTON)`, `gpio_set_direction(BUTTON, GPIO_MODE_INPUT)`, `gpio_set_pull_mode(BUTTON, GPIO_PULLUP_ONLY)` | `gpio-input` r1–r2, s1–s2, u1–u2; `gpio.h` l.188 |
| e4 | `gpio_get_level` returns 0 or 1; with a pull-up and a button to ground, 0 = pressed ("active low") | `gpio.h` l.135–144 ("0 the GPIO input level is 0 / 1 …"); `gpio-input/FACTS.md` l.101, l.161 |
| e5 | `gpio_set_level(LED, pressed)`: true → 1 (high, LED on), false → 0 | C: a `bool` converts to 1 or 0; `gpio.h` l.130 ("level Output level. 0: low ; 1: high"); `gpio` d4 (any non-zero = high) |
| e6 | `vTaskDelay(pdMS_TO_TICKS(10))` = 10 ms = one tick; reading again and again = polling | `components/freertos/Kconfig` l.33–37 (`FREERTOS_HZ` default 100 → 1 tick = 10 ms); `gpio/FACTS.md` l.92; `gpio-input` d2, d2b |
| r1b | The first build of a new project builds ESP-IDF's components too, about a minute | `first-project/FACTS.md` claim 13 (61 s on the S3); *from the take*: `r1-build-click` → `r1-build-done` (say the real time, rounded) |
| r1, r2, s1–s3 | Wrench = Build Project, lightning = Flash Device, monitor icon = Monitor Device; "Build Successful", "Flash Done" | `first-project/FACTS.md` claims 12, 17, 18; *from the take*: `r1-build-done`, `r1-flash-done`, `r2-…`, `monitor-click` |
| r2 | A new project may ask for the flash method once (UART) | `first-project/FACTS.md` claim 17; *from the take*: `r1-method` (present or not) |
| s1 | The second build only redoes what changed, so it's quick | `first-project/FACTS.md` claim 13 ("later builds only redo what changed"); `install-pi/FACTS.md` (incremental ≈ 18 s); *from the take*: `r2-build-click` → `r2-build-done` |
| h1 | Hold → LED on, let go → off | the program (`main_step1.c`); *from the bench clip 1* |
| q1 | The second prompt goes to the same Pi session, so Pi already knows the project and the first change | the take types both prompts into one running `pi` (`basic-gpio-build.ts`); *from the take*: `p2-done` (Pi's answer refers to the existing code) |
| q2, f2 | A press is a change from 1 to 0; remember the last level, act only on 1 → 0 | `gpio-input` e2 (counting presses), `gpio-input/FACTS.md` "Polling, edges and bounce" |
| q2, s6 | Reading every 10 ms debounces: at most one reading lands inside a bounce shorter than 10 ms, so one press gives one change; most switches bounce under 10 ms, a bad one longer | `gpio-input/FACTS.md` l.111–114 (Ganssle: average 1557 µs, max 6200 µs of 16 switches, "most … under 10 msec"); s6 is said **only if** the take's `presses` and the bench clip show one line per press |
| f3 | `!` means not: `!led_on` is true when `led_on` is false and false when it is true | C: the logical negation operator yields 1 if its operand compares equal to 0, else 0 (C11 §6.5.3.3) |
| f4 | `printf("LED on\n")` prints that line to the monitor, with no log prefix | `first-project/FACTS.md` claims 8, 21; *from the take*: `press-*` rows |
| s4 | The board prints its start-up messages, then `I (…) main_task: Calling app_main()`; this app never returns, so no "Returned from app_main()" line | v6.0.2 `components/freertos/app_startup.c` l.204, l.207; the program's `while (1)`; *from the take*: `mon-app` |
| s5 | Each press prints `LED on` / `LED off` alternately, starting with `LED on` (`led_on` starts false) | `lab/main/main.c`; *from the take*: `presses` (e.g. `["LED on","LED off","LED on","LED off"]`) |
| s7 | Ctrl+] stops the monitor | v6.0.2 `docs/en/api-guides/tools/idf-monitor.rst` l.66; `first-project/FACTS.md` claim 19 |
| z2 | Next up: Core skills | `AGENTS.md` course order (module 2 intro, no slug yet); `gpio-input` x2 says the same |

## Not claimed (kept off screen and out of the VO)

- How long Pi takes, what it costs, or which model is "best": not this video's subject.
- Anything about what Core skills contains (`AGENTS.md`, "The course is organic").
- `main/CMakeLists.txt`: the `main` component depends on every other component, so the GPIO driver
  needs no `REQUIRES` (v6.0.2 `docs/en/api-guides/build-system.rst` l.261, l.599). Only said if Pi
  changes that file (then one line, as `install-pi` c3c).
- The S3's own LED: many S3 boards have an addressable RGB LED (not on GPIO 2) that
  `gpio_set_level` can't drive; this video uses the external LED on GPIO 2. Nothing said about it
  unless the author wants a line (it would need a source for his board).

## Sources fetched (v6.0.2)

`components/esp_driver_gpio/include/driver/gpio.h` (l.71 `gpio_reset_pin`, l.130 `gpio_set_level`,
l.144 `gpio_get_level`, l.161 `gpio_set_direction`, l.188 `gpio_set_pull_mode`) ·
`components/esp_driver_gpio/src/gpio.c` l.465–484 (`gpio_reset_pin`: pull-up on, input and output
off) · `components/soc/esp32s3/include/soc/soc_caps.h` l.181–193 · `components/freertos/Kconfig`
l.33–37 · `components/freertos/app_startup.c` l.204–207 · `docs/en/api-reference/peripherals/gpio/esp32s3.inc` ·
`docs/en/api-guides/tools/idf-monitor.rst` · `docs/en/api-guides/build-system.rst`.
