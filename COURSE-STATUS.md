# Course status

One row per video, grouped by module. The curriculum set on 13 Nov 2026; the course order in `AGENTS.md` matches it.

| Column | Meaning |
|---|---|
| Rendered | a finished video file exists in `out/` |
| Reviewed | went through the review pass of 13 Nov 2026 (concrete want, larger type, no empty screens, full task names) and was checked by transcript and frames |
| Listened | someone has listened to the finished audio: not recorded anywhere yet, fill in as you go |
| Approved | you have signed the video off: not recorded anywhere yet, fill in as you go |
| New look | re-rendered with the 3D bench and the task characters (prototype only so far; Rive was dropped) |
| Your voice | narrated in your cloned voice with Chatterbox (`voices/mair/`, Turbo model; re-recorded 18 Nov 2026 as `ref-2.wav`, 35.6 s, clearer than the first 34 s take). Videos voiced before then are in the first recording until their next build |

✓ yes · – no · ? not recorded

## Promo (not in the course order)

| Video | Rendered | Reviewed | Listened | Approved | New look | Your voice | Notes |
|---|---|---|---|---|---|---|---|
| course trailer (`course-trailer`) | ✓ | – | ? | ? | – | ✓ | v2 (2:23, `out/promo/course-trailer.mp4`), for the survey and social posts: the problem (a letterbox that lights an LED or notifies your phone: reed switch, magnet, ESP32), an agent writes it but not for the goal it wasn't told (months on a battery), who you are (creator of Learn ESP32) and the new course, Learn ESP32 with AI, how it's taught, the 13 modules as "the plan so far". The name is voiced as "Mair" (your pick by ear). 4K for YouTube: `out/promo/course-trailer-4k.mp4` (20 Nov 2026), on YouTube at https://youtu.be/XrOtaiz0EoQ and played from there on the site's homepage and survey |
| course trailer, short cut (`course-trailer-short`) | ✓ | – | ? | ? | – | ✓ | 59.8 s for social feeds (`out/promo/course-trailer-short.mp4`): the letterbox problem, the agent writes it but not for your goal, who you are and Learn ESP32 with AI. Same scenes and voice clips as the full trailer. 20 Nov 2026: the end card shows `survey.learnesp32.com` under the name (last 3 s), so far only in the 4K render `out/promo/course-trailer-short-4k.mp4`; the 1080p file predates it |

## 0. Setup

| Video | Rendered | Reviewed | Listened | Approved | New look | Your voice | Notes |
|---|---|---|---|---|---|---|---|
| intro (`setup-intro`) | ✓ | – | ? | ? | – | ✓ | the course's first video (`out/0-setup/0-setup-intro.mp4`, 3:34): welcome to **Learn ESP32 with AI**, what an ESP32 is, the AI agent, why learn how it works (the agent can get a line wrong; it only knows what you asked, not what you're aiming for: the trailer's battery letterbox), how modules are taught, Setup's four videos (now five: the AI-agent video was split in two on 25 Nov 2026, so its map needs a re-cut). v2 (20 Nov 2026): the trailer's letterbox instead of the plant pot, syntax-coloured code, re-voiced in the new recording (`ref-2.wav`). To do: listen to the name (Whisper hears "Mayor" / "Matt Swartz", as in the trailer) and "letterbox" (the small model hears "litter box") |
| install ESP-IDF (`install-esp-idf`) | ✓ | – | ✓ | ✓ | – | ✓ | in your voice (5:16), listened and signed off 16 Nov 2026, in the first recording. The next build re-voices it in the new one (times move: re-plan, render, listen again) |
| first project (`first-project`) | ✓ | – | ? | ? | – | ✓ | `out/0-setup/2-first-project.mp4` (5:16), recorded on an ESP32-S3. v5 (20 Nov 2026): in your voice (new recording); next up is now "working with an AI agent" (was Basic GPIO); every new word defined (command palette, function, include, status bar, build, serial port, flash, monitor); no "debug" on the second list; the step pill no longer covers list titles. To do: listen to the port line at 4:01 (Whisper hears "slash div" for /dev) |
| AI agents, the theory (`ai-agents`) | ✓ | – | ? | ? | – | ✓ | `out/0-setup/3-ai-agents.mp4`, 25 Nov 2026: the explainer part of the old install-pi, split out on your review: what an agent does, the large language model behind it, the companies, subscription vs API key, Anthropic's four models and why Opus 5.5, GPT and Grok good options, DeepSeek and Qwen to watch; new "which agent" scene: the model companies' own agents (Claude Code, Codex) vs Pi (models from almost every company), the one you use, the learner's choice. "Pi" voiced as "Pie". Next up: installing Pi. To do: listen to "Pi" (said as "pie"?), "gives its models" (Whisper: "gives us models") |
| installing Pi (`install-pi`) | ✓ | – | ? | ? | – | ✓ | v1 `out/0-setup/3-install-pi.mp4` (7:21, 24 Nov 2026) is superseded. v2 in progress (25 Nov 2026, your review): "Pi" voiced as "Pie"; theory moved to `ai-agents`; a tour of pi.dev before installing; the package catalog (how to get there, how many, the filter, the package page) before the extension; dictation (VoxType + Parakeet on Linux, ask Pi which free one); Pi changes main.c to print the chip's serial number, type and capabilities, build/flash/monitor on the board, then a walk through the code. Script, overlays and both take scripts written; needs the two takes (you click Authorize; the ESP32-S3 plugged in), then render to `out/0-setup/4-install-pi.mp4`. 26 Nov 2026 fixes from your review: "Node JS" said in full (v7 split into v7/v7b), "anthropic auth" said "awth" not "aath", the code prompt read out word for word as it is typed after a line saying what we'll ask for; no step pill while pi.dev is on screen (it covered the address bar); re-rendered (9:47). To do: listen to "auth" at 3:30 and the Node JS line at 2:16 |
| chips and boards (`chips-and-boards`) | ✓ | – | ? | ? | – | ✓ | `out/0-setup/5-chips-and-boards.mp4` (9:29, 27 Nov 2026), your brief: where the datasheets are and what the codes mean. v2 (your review): USB through a serial chip, straight to the chip, or both (your board, photo); PSRAM = pseudo-static RAM, more on memory later in the course; your photo for the lid (N16R8). Animated: chip vs module vs board (the lid comes off), the ten chips ESP-IDF v6.0 supports (ESP32 · S · C · H · P), RAM / flash / PSRAM as workbench / bookshelf / side table, ESP32-S3-WROOM-1-N16R8 read piece by piece, chip names (S3R8, FN8), the R8 trap (GPIO 35–37). Recorded: espressif.com → SoCs → the S3 table → the datasheet's nomenclature and comparison → Modules → WROOM-1 PDF, Table 1-1; VS Code ESP-IDF terminal `python -m esptool flash-id` on your board (16 MB + 8 MB = N16R8); a new project uses 2 MB and no PSRAM. Next up: Basic GPIO. To do: listen to "WROOM" (the voice says "room") |

## 1. Basic GPIO

| Video | Rendered | Reviewed | Listened | Approved | New look | Your voice | Notes |
|---|---|---|---|---|---|---|---|
| intro (`basic-gpio-intro`) | ✓ | ✓ | ? | ? | – | ✓ | v2 (28 Nov 2026, review pass, rendered on the MacBook): `out/1-basic-gpio/0-basic-gpio-intro.mp4` (3:00) in your voice (`ref-2.wav`). Opens on the letterbox from the Setup intro, every word defined with a picture (pin, GPIO, level, volts, breadboard, resistor, ohm, module), the map shows the module's three parts (two theory videos, the build, the bench camera), no promises about later modules. Transcript checked: every line matches the script. To do: listen |
| output (`gpio`) | ✓ | ✓ | ? | ? | – | ✓ | v4 (28 Nov 2026, review pass, rendered on the MacBook): `out/1-basic-gpio/1-gpio.mp4` (8:50) in your voice. Every term defined (LED, pin, returns/ESP_OK, reset, listening/driving, circuit, resistor, ohm, volts, current, schematic, boot, argument, pull-up, floating, digital, FreeRTOS, task, blocked, watchdog, transistor); the under-the-hood views replaced with plain words; "we'll come back to that later" cut; "Next up: GPIO input"; all code syntax-coloured. Re-voiced y1 ("To wait" was heard "To waste") and k2 (the clone garbled "two hundred and twenty ohms"). Transcript checked. To do: listen to "Free R-TOS", "Wroom", "I O two". Your call: fold the "current" scene (45 s) into a note if 8:50 is too long |
| polled input (`gpio-input`) | ✓ | ✓ | ? | ? | – | ✓ | v4 (28 Nov 2026, review pass, rendered on the MacBook): `out/1-basic-gpio/2-gpio-input.mp4` (7:44) in your voice. Input/listen defined with a picture, a spring-lever example before the pull-up, polling / active low / microamp / datasheet defined; presses printed with `printf` (ESP_LOGI comes in Core skills), the line re-recorded in QEMU on ESP-IDF v6.1; "Next up: Core skills" (was "two jobs at once → FreeRTOS"). Transcript checked. To do: listen to "pin" (d2b, e5), "bounce". Your call: cut the GPIO 34 trap (u5, ~15 s) |
| AI-prompt build (`basic-gpio-build`) | – | – | – | – | – | – | planned 28 Nov 2026 (storyboard, facts, lab program, draft take `capture/takes/basic-gpio-build.ts` with 9 `TODO(linux)`): Pi writes an LED-follows-button app from a prompt that names the taught calls, then a second prompt makes each press toggle the LED and `printf` LED on/off; read the code, build, flash, monitor, press on the bench. Started from an empty project made off camera (the VO says so). Needs the Linux PC: the take on the ESP32-S3, timeline, voice, render to `out/1-basic-gpio/3-basic-gpio-build.mp4` |

## 2. Core skills

| Video | Rendered | Reviewed | Listened | Approved | New look | Your voice | Notes |
|---|---|---|---|---|---|---|---|
| intro (`core-skills-intro`) | ✓ | ✓ | ? | ? | – | ✓ | v1 (29 Nov 2026, built on the MacBook): `out/2-core-skills/0-core-skills-intro.mp4` (3:03) in your voice. The want grows the Basic GPIO bench (short press toggles, long press blinks, the board says what it saw, names the problem, someone else's code tells the presses apart); kitchen-tools example (knife and pan); the map: five theory videos and the build, each skill defined with a picture; every log line real QEMU output (ESP-IDF v6.1). Transcript checked. To do: listen to "E S P error T", "struct", "menu config". Your call: no bench-camera card on the map (the skills show in the monitor more than on the bench) |
| logging and esp_err_t (`logging`) | ✓ | – | ? | ? | – | ✓ | v1 (29 Nov 2026, built on the MacBook): `out/2-core-skills/1-logging.mp4` (8:13). printf first try (no level, no name, can't turn down) → ESP_LOGI/W with a tag; the line pulled apart; the five levels and the Info default; `esp_log_level_set`; `esp_err_t`, `esp_err_to_name`, `ESP_ERROR_CHECK` (and not around `gpio_get_level`); three traps (`%s` given an int → crash, logging every pass floods, ESP_ERROR_CHECK restart loop). Every log line real QEMU (v6.1). Transcript checked. To do: listen to "quiet" (p7), "E S P log W/D/V", "menu config", "E S P error T". Your call: leave `ESP_ERROR_CHECK_WITHOUT_ABORT` out |
| C primer: pointers and structs (`c-pointers-structs`) | ✓ | – | ? | ? | – | ✓ | v1 (29 Nov 2026): `out/2-core-skills/2-c-pointers-structs.mp4` (8:12). A press counter that stays 0 (a copy) → RAM as numbered boxes → `&`, `int *`, `*count`; struct as a parcel label, `gpio_config_t` filled by name (left-out fields are 0, the `.mode` trap), `gpio_config(&io_conf)` = the three Basic GPIO calls; `esp_chip_info(&info)`; `->` and `const`; `const char *TAG`; NULL → Guru Meditation → restart. Real QEMU labs. Transcript checked. To do: listen to "io_conf", "pin" (s8), "char". Small: says "text" where logging says "string" for `"button"`; the code panel has a gap for ~11 s at the start. Your call: keep the extra NULL line n4 |
| C primer: callbacks (`c-callbacks`) | ✓ | – | ? | ? | – | ✓ | v1 (29 Nov 2026): `out/2-core-skills/3-c-callbacks.mp4` (8:04). `watch_button` full of LED code (✗ every program needs its own copy) → a garage buzzer example → `watch_button(pin, on_press, on_long_press, arg)`, the long press on reaching 1000 ms; the typedef read in plain words; `void *arg` context; one real ESP-IDF API taking a callback; mistakes (`f()` vs `f`, wrong signature: real compile error, a callback that blocks). Real QEMU labs. Transcript checked. To do: listen to "app main" (c4), "arg" (g1), "a pointer to a function" (e2) |
| components and the registry (`components`) | ✓ | – | ? | ? | – | ✓ | v1 (29 Nov 2026): `out/2-core-skills/4-components.mp4` (10:31). The callbacks video's helper moved into `components/button_helper/` (SRCS, INCLUDE_DIRS, REQUIRES; real build errors when REQUIRES or INCLUDE_DIRS is left out); main and ESP-IDF are components; the registry, `idf.py add-dependency "espressif/button^4.2.3"`, `idf_component.yml`, `managed_components/` and `dependencies.lock` (commit the lock); `espressif/button` with its config struct and callbacks. Real lab runs (registry fetched 29 Nov). Transcript checked. To do: listen to "include dirs", "git", "Espressif", "managed components". Longest of the module: worth a look for cuts |
| menuconfig (`menuconfig`) | ✓ | – | ? | ? | – | ✓ | v1 (29 Nov 2026): `out/2-core-skills/5-menuconfig.mp4` (8:53). A friend's board with other pins (editing `#define`s breaks the next version) → a car order sheet example → `idf.py menuconfig` / the SDK Configuration Editor, the menu drawn from the real screen (esp-idf-kconfig 3.12); log level Info → Warning; `sdkconfig` and `CONFIG_` names; flash size 2 → 4 MB (the warning goes away); your own `Kconfig.projbuild` options used as `CONFIG_LED_GPIO`; `sdkconfig.defaults`; mistakes. Next up: FreeRTOS essentials. Real runs. Transcript checked. To do: listen to "K config dot proj build", "free R-T-O-S H Z" |
| AI-prompt build | – | – | – | – | – | – | VS Code recording; bench camera where the hardware shows something |

## 3. FreeRTOS essentials

| Video | Rendered | Reviewed | Listened | Approved | New look | Your voice | Notes |
|---|---|---|---|---|---|---|---|
| intro (`freertos-intro`) | ✓ | – | ? | ? | – | – | re-cut: its map shows the old single FreeRTOS section |
| tasks (`freertos-tasks`) | ✓ | – | ? | ? | – | – |  |
| stacks and watchdog (`freertos-stacks-watchdog`) | ✓ | – | ? | ? | – | – |  |
| queues (`freertos-queues`) | ✓ | – | ? | ? | – | – |  |
| mutexes (`freertos-mutexes`) | ✓ | – | ? | ? | – | – | check against the split: uses tasks pinned to a core (two cores, module 8) |
| semaphores (`freertos-semaphores`) | ✓ | ✓ | ? | ? | – | – | re-cut if the split goes ahead: its trap scene leans on priority inversion. The timeline is switched to your voice (voiced and re-timed, not rendered yet; `t2` re-voiced because the clone dropped "take"). `t2` and `f2` sound great in the new recording (tested 18 Nov 2026). To do: re-voice and re-plan in the new recording, then render in your voice |
| AI-prompt build | – | – | – | – | – | – | VS Code recording; bench camera where the hardware shows something |

## 4. Advanced GPIO

| Video | Rendered | Reviewed | Listened | Approved | New look | Your voice | Notes |
|---|---|---|---|---|---|---|---|
| intro (`advanced-gpio-intro`) | ✓ | – | ? | ? | – | – | re-cut: its map lacks touch and addressable LED |
| PWM (`pwm`) | ✓ | – | ? | ? | – | – |  |
| interrupts and debouncing (`gpio-interrupts`) | ✓ | – | ? | ? | – | – | debouncing coverage not checked |
| ADC | – | – | – | – | – | – |  |
| DAC | – | – | – | – | – | – |  |
| touch | – | – | – | – | – | – |  |
| addressable LED | – | – | – | – | – | – | new |
| AI-prompt build | – | – | – | – | – | – | VS Code recording; bench camera where the hardware shows something |

## 5. Debugging and memory

| Video | Rendered | Reviewed | Listened | Approved | New look | Your voice | Notes |
|---|---|---|---|---|---|---|---|
| intro | – | – | – | – | – | – |  |
| reading a crash | – | – | – | – | – | – | new |
| built-in USB JTAG | – | – | – | – | – | – |  |
| QEMU | – | – | – | – | – | – |  |
| heap | – | – | – | – | – | – |  |
| stack | – | – | – | – | – | – |  |
| PSRAM | – | – | – | – | – | – |  |
| partitions | – | – | – | – | – | – |  |
| AI-prompt build | – | – | – | – | – | – | VS Code recording; bench camera where the hardware shows something |

## 6. Storage

| Video | Rendered | Reviewed | Listened | Approved | New look | Your voice | Notes |
|---|---|---|---|---|---|---|---|
| intro | – | – | – | – | – | – |  |
| NVS | – | – | – | – | – | – |  |
| file systems | – | – | – | – | – | – |  |
| FAT | – | – | – | – | – | – |  |
| SD card | – | – | – | – | – | – |  |
| AI-prompt build | – | – | – | – | – | – | VS Code recording; bench camera where the hardware shows something |

## 7. Buses

| Video | Rendered | Reviewed | Listened | Approved | New look | Your voice | Notes |
|---|---|---|---|---|---|---|---|
| intro | – | – | – | – | – | – |  |
| UART | – | – | – | – | – | – |  |
| I2C | – | – | – | – | – | – |  |
| SPI | – | – | – | – | – | – |  |
| display with LVGL | – | – | – | – | – | – | new |
| I2S audio | – | – | – | – | – | – | new |
| AI-prompt build | – | – | – | – | – | – | VS Code recording; bench camera where the hardware shows something |

## 8. Advanced FreeRTOS

| Video | Rendered | Reviewed | Listened | Approved | New look | Your voice | Notes |
|---|---|---|---|---|---|---|---|
| intro | – | – | – | – | – | – | new: needed by the split |
| scheduler and priorities (`freertos-scheduler`) | ✓ | – | ? | ? | – | – | moves here in the split |
| delay-until (`freertos-delay-until`) | ✓ | – | ? | ? | – | – | moves here in the split |
| two cores (`freertos-two-cores`) | ✓ | – | ? | ? | – | – | moves here in the split |
| priority inversion (`freertos-priority-inversion`) | ✓ | ✓ | ? | ? | – | – | moves here in the split |
| task notifications | – | – | – | – | – | – | next in the old order |
| event groups | – | – | – | – | – | – |  |
| timers | – | – | – | – | – | – |  |
| critical sections | – | – | – | – | – | – |  |
| task stats | – | – | – | – | – | – |  |
| AI-prompt build | – | – | – | – | – | – | VS Code recording; bench camera where the hardware shows something |

## 9. Connectivity

| Video | Rendered | Reviewed | Listened | Approved | New look | Your voice | Notes |
|---|---|---|---|---|---|---|---|
| intro | – | – | – | – | – | – |  |
| Wi-Fi | – | – | – | – | – | – |  |
| event loop | – | – | – | – | – | – |  |
| provisioning | – | – | – | – | – | – | new |
| time | – | – | – | – | – | – |  |
| HTTP client | – | – | – | – | – | – |  |
| server and WebSockets | – | – | – | – | – | – |  |
| website on chip | – | – | – | – | – | – |  |
| MQTT | – | – | – | – | – | – |  |
| ESP-NOW | – | – | – | – | – | – |  |
| OTA | – | – | – | – | – | – |  |
| AI-prompt build | – | – | – | – | – | – | VS Code recording; bench camera where the hardware shows something |

## 10. Bluetooth LE

| Video | Rendered | Reviewed | Listened | Approved | New look | Your voice | Notes |
|---|---|---|---|---|---|---|---|
| intro | – | – | – | – | – | – |  |
| beacons | – | – | – | – | – | – |  |
| GAP | – | – | – | – | – | – |  |
| GATT server | – | – | – | – | – | – |  |
| GATT client | – | – | – | – | – | – |  |
| AI-prompt build | – | – | – | – | – | – | VS Code recording; bench camera where the hardware shows something |

## 11. Low power

| Video | Rendered | Reviewed | Listened | Approved | New look | Your voice | Notes |
|---|---|---|---|---|---|---|---|
| intro | – | – | – | – | – | – |  |
| light sleep | – | – | – | – | – | – |  |
| deep sleep and wake sources | – | – | – | – | – | – |  |
| power management | – | – | – | – | – | – | new |
| measuring current | – | – | – | – | – | – | new |
| AI-prompt build | – | – | – | – | – | – | VS Code recording; bench camera where the hardware shows something |

## 12. Shipping

| Video | Rendered | Reviewed | Listened | Approved | New look | Your voice | Notes |
|---|---|---|---|---|---|---|---|
| intro | – | – | – | – | – | – |  |
| security | – | – | – | – | – | – | new |
| unit tests | – | – | – | – | – | – | new |
| versioning | – | – | – | – | – | – | new |
| capstone project | – | – | – | – | – | – | new; doubles as this module's build |

## Prototypes (not course videos)

| Video | Rendered | Notes |
|---|---|---|
| visual prototype (`proto-visual`): 3D bench + task characters, one semaphore beat | ✓ | `out/prototypes/`. `proto-visual-your-voice.mp4` is re-timed (narration laid out from the voice, picture cued on "gives" / "wakes" / "LED" / "39"). To do: re-render `proto-visual-edge.mp4` with the same timing (`vo-edge.json` / `vo-edge.wav` are already rebuilt) |

## Totals

- Theory videos: 82, of which 19 rendered and 2 reviewed.
- AI-prompt builds: 11, none started.
- New look: 0. Your voice: 2.

Optional later modules, not listed: USB on the S3; Thread, Zigbee or Matter on the C5s.
