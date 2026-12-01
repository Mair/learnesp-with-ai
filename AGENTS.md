# Learn-ESP32-v-2 — the live project

This repo is the **only** place where explainer-video work happens. Every
change goes here: source, timelines, audio builds, renders, docs.

## Asking the course author: one option at a time

When a decision is needed, show **one option**: your recommendation, which the author takes
or turns down. Never a menu of choices ("(a) … (b) … (c) …"). If the author turns it
down, offer the next one.

## Pure ESP-IDF — no Arduino. Ever.

This course is an **ESP-IDF reference**. Every line of code a learner sees is
plain ESP-IDF C:

- **No Arduino functions or concepts**: no `setup()` / `loop()`, `pinMode`,
  `digitalWrite`, `digitalRead`, `delay`, `millis`, `Serial`, `ledcWrite`,
  `analogRead`, `LED_BUILTIN`, Arduino IDE menus (Core Debug Level, etc.) or
  the arduino-esp32 core (`esp32-hal-*.c`).
- **Entry point is `void app_main(void)`**; loops are `while (1) { … }` inside it
  (or in your own FreeRTOS task).
- **The only way to wait is `vTaskDelay(pdMS_TO_TICKS(ms))`** (FreeRTOS ticks,
  default `CONFIG_FREERTOS_HZ = 100` → 1 tick = 10 ms). No `delay()`.
- **Use the ESP-IDF driver APIs** (`driver/gpio.h`, `driver/ledc.h`, …), their
  `esp_err_t` return values, `ESP_ERROR_CHECK`, `ESP_LOGx`, and `menuconfig`
  options. Research sources are ESP-IDF, the HAL/LL headers, the datasheet and
  the TRM — never arduino-esp32.
- **The PWM video (`src/scenes/pwm/`)** was first made with Arduino calls
  (`ledcAttach`, `ledcWrite`, …) and has been rewritten in ESP-IDF LEDC
  (`ledc_timer_config`, `ledc_channel_config`, `ledc_set_duty` +
  `ledc_update_duty`, the fade calls and `ledc_set_freq`).

## Code on screen is always syntax-coloured

Whenever a video writes code out, it is colour-highlighted like an editor would show it, never
plain white: `highlightC()` in `src/components/syntax.tsx`, colours in the explainer-video skill,
`STYLE.md` "Code on screen". Videos made before this rule (20 Nov 2026) get it at their next build.

## Teach driving, not the engine

The course teaches people **how to use** the ESP32. You don't need to know how
an engine works to drive a car, and you don't need to know how the driver
writes registers to use `gpio_set_level`. Keep it simple enough that a
beginner follows every line the first time.

- **No under-the-hood scenes.** No descent from your call → driver source →
  HAL/LL → registers → silicon. No register names, addresses, bit fields,
  `_ll_` / `_hal_` functions or driver source code on screen or in the VO.
- **Show what the learner types and what they get**: the call, each argument
  in plain words, what the pin / LED / speaker / log does, the mistakes
  people make (with the error they'll see and the fix).
- A behaviour the learner will *notice* is in, even if the reason is deep:
  "the fade takes 2.76 s, not 2.8", "255 isn't fully on, 256 is", "this
  call blocks your task". Say *what* happens and what to do about it, not the
  code path that causes it.
- Plain words over jargon; one idea per line; fewer numbers. If a detail
  doesn't change what the learner types or expects, cut it.
- **Research still goes all the way down** (driver source, TRM) so every claim
  is true, but it stays in `FACTS.md`; it doesn't go on screen.

## Every term defined, for people new to all of it

The viewers are new to embedded programming and to this vocabulary. Every technical term (and
every everyday word used in a special sense, like *free*, *empty*, *give*, *take*) is defined
in plain words, with a picture, the first time a video uses it; one word per idea; comparisons
use the same terms for both sides; each new concept gets a real-world example with a graphic
before the code. Details: explainer-video skill, `SCRIPT.md` "Define every word, with a
picture".

## The course is organic: assume nothing about what it will include

The course is built as it goes, one instruction at a time. Its structure, topics, tools
and hardware can change at any point. So nothing on screen, in the VO or in the docs may
assume or promise what the course will or won't contain:

- **No claims about the rest of the course**: never "this course doesn't use a debugger",
  "we won't need X", "the rest of the course uses the original ESP32", "you'll never …",
  "later we'll always …". If a step offers a choice the video doesn't explain, say what to
  pick for now (or what you picked) and move on: "Choose the first entry."
- **No assumptions when building**: don't leave something out (or put it in) because you
  expect a later video to cover it, or not to. Do what the instruction asks; if the scope is
  unclear, ask.
- The only forward reference allowed is the next video in the course order below ("Next
  up: …"), which the course author sets.

## ESP-IDF v6.0 or later. Always.

Every API, default, file path, line number and log message a video shows or
a `FACTS.md` cites comes from **ESP-IDF v6.0 or later**, never v5.x or older.

- **Current reference: tag `v6.0.2`.** A local checkout is at
  `~/.espressif/v6.0.2/esp-idf`; read it there, or fetch raw files from
  `github.com/espressif/esp-idf` at tag `v6.0.2` (or `release/v6.0`). If a
  newer v6.x/v7.x is installed, use the newest one and say which in `FACTS.md`.
- **Name the exact version at the top of every `FACTS.md`** (tag, not just
  "v6"), so a later re-check knows what was read.
- **v6 moved the HAL.** The LL headers are in
  `components/esp_hal_<periph>/<target>/include/hal/*_ll.h` (e.g.
  `esp_hal_ledc/esp32/include/hal/ledc_ll.h`), not `components/hal/<target>/…`.
  Drivers are still in `components/esp_driver_<periph>/`.
- An API that is deprecated or removed in v6 is not used on screen, even if
  it still compiles.
- `gpio`, `gpio-input`, `freertos-tasks`, `gpio-interrupts` and `pwm` were first researched on v5.5 and have been re-checked against v6.0.2
  (each `FACTS.md` has a "Re-checked v5.5 → v6.0.2" note). Anything quoted on
  screen that carries a source line number (e.g. `gpio_isr_handler_add(564):`
  in a log line) must be re-checked whenever the reference tag changes.

## Course order — use only what's been taught

A video may only use APIs and concepts that earlier videos taught.
The course is thirteen modules, in the order below (set 13 Nov 2026; it can still change, see
"The course is organic"). **Every module opens with a short intro video**
(`<module>-intro`, see the explainer-video skill, `SCRIPT.md` "Section intro"), the setup
module included.

Each module is taught in three parts:
1. **Theory**: the explainer videos (explainer-video skill).
2. **Build**: a VS Code recording of an AI prompt creating a demo app that uses the theory
   just shown (`vs-code-recording` skill). One build per group of theory videos.
3. **Bench camera** (optional): the real project on camera, where the hardware does something
   you can see.

**`COURSE-STATUS.md` lists every video and where it stands** (rendered, reviewed, listened,
approved, new look, your voice). Update it whenever a video's status changes.

**0. Setup** (screen recordings, `vs-code-recording` skill; `out/0-setup/`)
0. intro
1. `install-esp-idf`: VS Code, the ESP-IDF extension, ESP-IDF (via EIM)
2. `first-project`: create an empty project that prints Hello World (recorded on an ESP32-S3; the VO says to choose the chip on your own board)
3. `ai-agents`: working with an AI agent, the theory (what an agent does, the model behind it,
   Anthropic's models, other options, which agent: the model companies' own vs Pi)
4. `install-pi`: installing Pi (pi.dev, install, the package catalog, the Claude extension, sign
   in, a first question, dictation, Pi changing the code on a real board)
5. chips and boards

**1. Basic GPIO**
0. `basic-gpio-intro`: what GPIO is, what this module builds
1. `gpio`: output (switch an LED)
2. `gpio-input`: polled input (read a button)

**2. Core skills**
intro → logging and `esp_err_t` → C primer: pointers and structs → C primer: callbacks →
components and the registry → menuconfig

**3. FreeRTOS essentials** (just enough to get going)
`freertos-intro` → `freertos-tasks` → stacks & watchdog → queues → mutexes → semaphores

**4. Advanced GPIO** (may use everything from modules 1 to 3)
0. `advanced-gpio-intro`
1. `pwm`: dimming and tones (LEDC)
2. `gpio-interrupts`: needs FreeRTOS (tasks, queues, `…FromISR`,
   `portYIELD_FROM_ISR`); with debouncing
3. `adc`: reading a voltage
4. `dac`: putting out a voltage (original ESP32: GPIO 25/26; ESP32-S2: 17/18)
5. touch
6. addressable LED

**5. Debugging and memory**
intro → reading a crash → built-in USB JTAG → QEMU → heap → stack → PSRAM → partitions

**6. Storage**
intro → NVS → file systems → FAT → SD card

**7. Buses**
intro → UART → I2C → SPI → display with LVGL → I2S audio

**8. Advanced FreeRTOS**
intro → scheduler & priorities → delay-until → two cores → priority inversion →
task notifications → event groups → timers → critical sections → task stats

**9. Connectivity**
intro → Wi-Fi → event loop → provisioning → time → HTTP client → server and WebSockets →
website on chip → MQTT → ESP-NOW → OTA

**10. Bluetooth LE**
intro → beacons → GAP → GATT server → GATT client

**11. Low power**
intro → light sleep → deep sleep and wake sources → power management → measuring current

**12. Shipping**
intro → security → unit tests → versioning → capstone project

Each video's "next:" points to the next video in this list; the last video of a
module points to the next module's intro. Don't say "last
time" for something taught more than one video back; name the video instead.

**The existing FreeRTOS videos were made for the old order** (one FreeRTOS section:
intro → tasks → scheduler → delay-until → two cores → stacks & watchdog → queues → mutexes →
priority inversion → semaphores). Splitting it into modules 3 and 8 breaks some of what they
assume, and they have not all been checked against the new order yet. Known so far:
- `freertos-semaphores` (module 3) has a trap scene built on priority inversion, pinned tasks
  and `uxTaskPriorityGet`, which now come later (module 8).
- `freertos-mutexes` (module 3) uses tasks pinned to a core, taught in two cores (module 8).
- "Next up" lines and `freertos-intro`'s map follow the old order; `advanced-gpio-intro`'s map
  lacks touch and addressable LED.
Check a video against this list before re-rendering it, and note what you find in
`COURSE-STATUS.md`.

So in FreeRTOS essentials, GPIO is limited to what Basic GPIO taught:
`gpio_reset_pin`, `gpio_set_direction`, `gpio_set_level`,
`gpio_set_pull_mode`, `gpio_get_level`, polled in a loop. No `gpio_config`
with `intr_type`, no ISR service, no interrupts. Each task drives its own
pin(s), and no two tasks touch the same pin.

- **Read, write, render here.** Paths: `src/scenes/<slug>/`,
  `public/<slug>/`, `out/<section>/<slug>.mp4`, `out/<section>/<slug>-stems/`,
  where `<section>` is `0-setup`, `1-basic-gpio`, `2-core-skills`, `2-freertos` or
  `3-advanced-gpio` for the videos made so far (`2-freertos` holds module 3's FreeRTOS videos:
  it was named before the renumbering). Those folders keep their names even though the modules were
  renumbered; a new module's folder is named when its first video is made.
- **Rendered files are numbered**: `out/<section>/<n>-<slug>.mp4` and
  `out/<section>/<n>-<slug>-stems/`, where `<n>` is the video's place in its module
  (intro = 0, as in the course order above). The timeline exports `NUMBER`; the audio
  script and the `package.json` render path use it. Slugs, `src/scenes/<slug>/` and
  `public/<slug>/` stay unnumbered. Done so far: `0-setup`, `1-basic-gpio`, `2-core-skills`.
- **`out/` is backed up to Backblaze B2** by `scripts/sync-b2.sh` (upload only, nightly).
  Before pulling anything *down* from B2, read the "PULLING FROM B2" note at the top of
  that script: download only the files missing locally, never the whole bucket (doing so on
  1 Dec 2026 hit the B2 daily download cap).
- **Never edit the old spike** at
  `~/projects/learnesp32.com/spike-course/esp32-remotion`. It's the
  pre-migration prototype ("first-light" there = "pwm" here), kept frozen as
  a reference. If a session starts in that tree, switch here before
  changing anything.
- Videos are named by topic (`pwm`, not `first-light`).
- For video work, load the `explainer-video` skill (`.pi/skills/explainer-video`).
- For screen-recorded VS Code videos (ESP-IDF terminal, editor, an AI agent
  writing code, flashing), load the `vs-code-recording` skill
  (`.pi/skills/vs-code-recording`); it builds on `explainer-video`.
- Git repo: start from a clean tree; commit at each milestone the user approves.
