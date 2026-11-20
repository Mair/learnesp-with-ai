# Setup intro: facts

**ESP-IDF tag: `v6.0.2`** (`~/.espressif/v6.0.2/esp-idf`). The Setup videos are described from
their own storyboards and `FACTS.md`, which source them.

| Claim (screen / VO) | Source |
|---|---|
| The course is called **Learn ESP32 with AI** (the author, 18 Nov 2026: "I already have a LearnESP32.com course. This should be Learn ESP32 with AI"; and 20 Nov 2026 for this video); its author is Mair Swartz | the course trailer (`course-trailer/STORYBOARD.md`); the author's own recording (`voices/mair/ref.wav`: "Hi, my name is Mair Swartz, and I'd like to introduce you to this course called Learn ESP32"); the site learnesp32.com |
| The course is about building ESP32 projects with the help of an AI agent | the same recording ("discovering the use of AI when programming microcontrollers … build it quickly and efficiently using AI"); `AGENTS.md` "Course order" (each module's build is an AI prompt creating a demo app) |
| The gadget idea: a letterbox that switches on a light and messages your phone when a letter comes in; a switch on the flap tells the tiny computer the flap opened | shown as an idea, not built. The same letterbox as the course trailer (`course-trailer/FACTS.md` l.11, 17: a reed switch on the frame, a magnet on the flap; it replaced the plant pot, the author, 18 Nov 2026, and in this video 20 Nov 2026) |
| "Most of them have Wi-Fi and Bluetooth built in, so a letterbox like that can send a message to your phone" | Wi-Fi as above (`soc_caps.h`); how it would send the message is not claimed (no protocol, no app) |
| A microcontroller is a whole computer on one chip (processor, memory, pins) that runs one program and controls the parts wired to it | ESP32 datasheet v5.x §1 "Overview" (CPU cores, ROM/SRAM, GPIOs and peripherals on one chip); the course's `gpio` video (your program drives the pins) |
| The ESP32 is a family of microcontrollers made by Espressif | ESP-IDF v6.0.2 `README.md` l.5 "ESP-IDF is the development framework for Espressif SoCs"; the targets under `components/soc/` (esp32, esp32s2, esp32s3, esp32c2, esp32c3, esp32c5, esp32c6, esp32c61, esp32h2, esp32h21, esp32h4, esp32p4) |
| "Most of them have Wi-Fi and Bluetooth built in" | `components/soc/<target>/include/soc/soc_caps.h` (v6.0.2): `SOC_WIFI_SUPPORTED 1` **and** `SOC_BT_SUPPORTED 1` on 7 of the 12 targets (esp32, esp32s3, esp32c2, esp32c3, esp32c5, esp32c6, esp32c61); Wi-Fi only: esp32s2; Bluetooth only: esp32h2, esp32h21, esp32h4; neither: esp32p4 |
| Chip names on screen: ESP32, ESP32-S3, ESP32-C3, ESP32-C6 | the same targets (all four have Wi-Fi and Bluetooth) |
| ESP-IDF is Espressif's own framework for ESP32 programs, written in C | `README.md` l.5 (above); ESP-IDF Programming Guide v6.0 "Get Started" (apps are C, entry point `app_main`) |
| ESP-IDF runs on Windows, macOS and Linux | `README.md` l.5 "supported on Windows, Linux and macOS"; `install-esp-idf/FACTS.md` (the install on all three) |
| An AI agent writes and changes code from what you ask it in plain words; what you ask is a prompt | general definition, as used by the `vs-code-recording` skill ("an AI agent writing code from a prompt"). No product is named |
| "More and more code is written by AI" | general statement of the author's (`course-trailer/FACTS.md` l.10); no figure on screen |
| The letterbox program on screen (the prompt "Light the LED when the letterbox flap opens.", FLAP on GPIO 4 with the pull-up, LED on GPIO 2, `gpio_get_level` → `gpio_set_level` every 50 ms) and "it works: open the flap and the light comes on" | the course trailer's program, `course-trailer/lab/main/main.c` and `course-trailer/FACTS.md` l.17 (flap open = switch open = the pull-up holds the pin at 1 = LED on) |
| The agent's mistake: `vTaskDelay(50)` waits 50 ticks = **half a second**, not 50 ms | `CONFIG_FREERTOS_HZ` default 100 → 1 tick = 10 ms (`freertos-tasks/FACTS.md` l.311–312; `AGENTS.md`); the `gpio` video's `vTaskDelay` scene |
| The agent only knows what you asked for, not what you're aiming for; "runs on a battery for months" is not in the prompt | the course trailer's goal scene (`course-trailer/STORYBOARD.md`) |
| On a battery, this program (the chip awake all the time) drains it in days | `course-trailer/FACTS.md` l.19 (datasheet v5.3 Table 4-2, Modem-sleep 20–68 mA: about 1½ to 5 days on 2 × AA). No number on screen |
| To last for months, the chip has to sleep, with almost everything in it switched off, until the flap opens; that's a whole different program | `course-trailer/FACTS.md` l.20–21 (Deep-sleep 10 µA with the RTC on; an RTC GPIO can wake the chip, `esp_sleep_enable_ext0_wakeup`; the chip restarts on every wake, so the program is wake → act → sleep, not a `while (1)` loop). "Almost everything switched off": in Deep-sleep the CPUs, most RAM and the digital peripherals are powered down and only the RTC domain stays on (ESP-IDF v6.0.2 `docs/en/api-reference/system/sleep_modes.rst`) |
| Knowing how the ESP32 works lets you tell the agent your goal and check what it builds | the course trailer's y6 (the course's purpose, the author, 18 Nov 2026) |
| Each module is taught in three parts: theory videos, a build (an AI agent creating a demo app from a prompt, recorded in VS Code), and, where the hardware does something you can see, the real board on camera | `AGENTS.md` "Course order" ("Each module is taught in three parts … Bench camera (optional)") |
| Setup has four videos, in this order: install ESP-IDF · first project · working with an AI agent · chips and boards | `AGENTS.md` "Course order", module 0 |
| `install-esp-idf`: VS Code, the ESP-IDF extension, and ESP-IDF itself (via EIM) | `install-esp-idf/STORYBOARD.md`, `FACTS.md`; the render prints `ESP-IDF v6.1` for `idf.py --version` |
| `first-project`: an empty project that prints `Hello world!` on a board | `first-project/STORYBOARD.md` (goal), `FACTS.md` claim 18 (the monitor prints `Hello world!`) |
| VS Code is an editor: the program you write code in | `install-esp-idf/FACTS.md` (VS Code is the editor the course installs) |
| The first project needs an ESP32 board and a USB cable | `first-project/FACTS.md` claims 8, 17 (printf and flashing go over the USB cable) |
| Every new word is explained the first time it comes up | `AGENTS.md` "Every term defined, for people new to all of it" (a standing rule for every video) |

Not claimed (on purpose): which board or chip later videos use, which AI agent, what the two
Setup videos that don't exist yet will show beyond their titles, and any list of later modules
(`AGENTS.md` "The course is organic").
