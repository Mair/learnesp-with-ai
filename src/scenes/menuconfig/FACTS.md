# menuconfig — facts

**ESP-IDF reference: tag `v6.0.2`** (raw files from `github.com/espressif/esp-idf` at `v6.0.2`, read
29 Nov 2026). **Lab: ESP-IDF v6.1** (`~/.espressif/v6.1/esp-idf`, `IDF_VER v6.1`), esp-idf-kconfig
**3.12.0** (its Textual `esp_menuconfig` is what `idf.py menuconfig` runs), Espressif QEMU
`esp_develop_9.2.2_20260417`, machine `esp32`, build defaults (`-Og`, Picolibc, `-std=gnu23`).
Every Kconfig text compared below is the same in v6.0.2 and v6.1 unless noted.

Module 2 (Core skills), video 5, after `components` (video 4). Next up: "FreeRTOS essentials"
(module 3's intro, `freertos-intro`).

## What the learner already has (earlier videos)

- `components`: the program this video starts from (`espressif/button` 4.2.3, `toggle` / `blink`
  with a `led_t`, `button_config_t btn_cfg = { .long_press_time = 1000 }`, `#define LED GPIO_NUM_2`,
  `#define BUTTON GPIO_NUM_18`, app_main returns). git defined in one line there.
- `logging`: `ESP_LOGI`, the five levels, default Info, `esp_log_level_set` "changes a tag's level while
  the program runs"; menuconfig named once ("the menu of project settings"), no promise.
- `core-skills-intro` m8: "In menuconfig, you change your project settings in a menu, without touching
  your code. A setting is a choice that gets built into your program, like how many messages the
  monitor shows." — the menu shown there: `Component config → Log → Log Level · Default log verbosity`.
- `chips-and-boards` y7/y8: "a new project only uses two megabytes of the flash … How much of it your
  program uses is a setting in each project"; `python -m esptool flash-id` reads the real size.
- `gpio` y2: "By default, it ticks a hundred times every second, so one tick is ten milliseconds."
- `gpio` FACTS: GPIO 34–39 are input only (`SOC_GPIO_VALID_OUTPUT_GPIO_MASK` excludes them) and have
  no pull-up (gpio-input FACTS l.88).
- `c-pointers-structs`: "any field you leave out is set to zero"; headers ("the file you include").

## Facts used on screen / in the VO

| Fact | Source |
|---|---|
| Project settings live in one file, `sdkconfig`, in the project's root folder; menuconfig edits it | v6.0.2 `docs/en/api-guides/build-system.rst` l.30 ("Project configuration is held in a single file called sdkconfig in the root directory … modified via idf.py menuconfig"); `docs/en/api-guides/kconfig/index.rst` l.11 |
| "This file should not be edited manually, because there can be relationships between the configuration options that could be broken by manual editing. Instead, the idf.py menuconfig command … should be used." | v6.0.2 `docs/en/api-guides/kconfig/project-configuration-guide.rst` l.18 |
| sdkconfig's own first lines: `# Automatically generated file. DO NOT EDIT.` / `# Espressif IoT Development Framework (ESP-IDF) 6.1.0 Project Configuration` | lab `sdkconfig.p0` l.2–3 |
| A new project's sdkconfig is **3,774 lines** ("almost four thousand") | lab `wc -l sdkconfig.p0` = 3774 (k0, with the two pin settings: 3783) |
| `idf.py menuconfig` opens a text menu (TUI) in the terminal; arrow keys navigate | project-configuration-guide.rst l.22, l.33–36 ("Navigation is realized by arrow keys, other hotkeys are described in the lower part of the window") |
| VS Code: the command **ESP-IDF: SDK Configuration Editor (Menuconfig)** (also the status-bar icon); "equivalent to idf.py menuconfig" | vscode-esp-idf-extension `package.nls.json` (master, fetched 29 Nov 2026) l.79 `"espIdf.menuconfig.start.title": "SDK Configuration Editor (Menuconfig)"`; its README (v2.3.0 package) l.74 ("clicking status bar icon … or press F1 and typing ESP-IDF: SDK Configuration Editor"), l.164 ("This is equivalent to idf.py menuconfig"). The video shows only the command name |
| **The menu as drawn** (title, path bar, rows, values in brackets, `--->`, `(default value)`, `(default selection)`, `(X)` / `( )`, the footer `q Quit  s Save  o Load  d Save min  / Search  ? Info  f Help  c Name  a All  r Reset  p Palette`) | real screenshots of `esp_menuconfig` (esp-idf-kconfig 3.12.0) taken headless with Textual's test pilot: `lab/screens/shoot.py`, text in `lab/screens/*.txt` (colours from the SVG: path bar `#ffa62b`, highlight `#0178d4`, background `#121212`/`#272727`) |
| Top level (before your own menu): Build type · App Update config · Bootloader config · Security features · Application manager · Serial flasher config · Partition Table · Compiler options · Component config · `[ ] Make experimental features visible` | `lab/screens/top0.txt` (variant p0) |
| With `main/Kconfig.projbuild`: **Button project** appears between Partition Table and Compiler options | `lab/screens/top.txt`; build-system.rst l.739 ("If you want to include configuration options at the top level of menuconfig, rather than inside the Component Configuration sub-menu, then these can be defined in the Kconfig.projbuild file") |
| Keys: Enter / → opens, ← / Backspace leave, **Escape** goes back a level (at the top: quit), **s** save, **q** quit ("Save configuration? (Y)es (N)o (C)ancel" only if there are unsaved changes), **/** search | `esp_menuconfig/widgets.py` l.27–37 (bindings), `app.py` l.80–92 (footer bindings), l.113–124 (quit dialog), l.317–324 (Escape) |
| Saving shows "Configuration saved to '<path>'" | `app.py` l.137–142 (`notify(msg)`), `esp_kconfiglib/core.py` l.1892. **Not captured** in the headless screenshot (the toast didn't render in test mode); drawn from the source |
| Path: `(Top) > Component config > Log > Log Level`; rows `Default log verbosity (Info) (default value)  --->`, `Maximum log verbosity (Same as default) (default value)  --->`, `Level Settings  --->` | `lab/screens/loglevel.txt`; v6.0.2 `components/log/Kconfig` l.1 `menu "Log"`, l.49 `rsource "./Kconfig.level"`; `Kconfig.level` l.1 `menu "Log Level"`, l.3–5 `choice LOG_DEFAULT_LEVEL bool "Default log verbosity" default LOG_DEFAULT_LEVEL_INFO` (v6.0.2 = v6.1, `diff` empty) |
| The six choices: No output · Error · Warning · `(X) Info (default selection)` · Debug · Verbose | `lab/screens/verbosity.txt`; `Kconfig.level` l.18–29 |
| After picking Warning: `Default log verbosity (Warning)  --->` (no "(default value)") | `lab/screens/afterwarn.txt` |
| In sdkconfig after saving: `CONFIG_LOG_DEFAULT_LEVEL_WARN=y`, `CONFIG_LOG_DEFAULT_LEVEL=2`; the changed choice lines lose their `# default:` line, every untouched setting keeps one | lab `screens` work copy (l.2413–2420); `diff` against `sdkconfig.k0` (FACTS "Lab": the shoot's sdkconfig) |
| `# default:` above a setting = still at its default (esp-idf-kconfig 3.x "defaults policy: use sdkconfig"; a value loaded from `sdkconfig.defaults` is written without it) | lab `sdkconfig.p0` (1,347 `# default:` lines); `sdkconfig.z` l.674–675, l.3486–3487 (no mark); build output `NOTE: Kconfig defaults policy: use sdkconfig` |
| Every setting has a `CONFIG_` name | sdkconfig; project-configuration-guide.rst l.58–76 (`#define CONFIG_…` in sdkconfig.h) |
| `CONFIG_FREERTOS_HZ=100` (with `# default:`) — the gpio video's hundred ticks a second | lab `sdkconfig.k0` l.2254–2255; v6.0.2 `components/freertos/Kconfig` l.33–37 `config FREERTOS_HZ … default 100` |
| The build turns sdkconfig into `sdkconfig.h`: `#define CONFIG_LOG_DEFAULT_LEVEL 2`, `#define CONFIG_LED_GPIO 2`, `#define CONFIG_BUTTON_GPIO 18`; its header says "Automatically generated file. DO NOT EDIT." | lab `b-w/config/sdkconfig.h` l.576; `b-k0/config/sdkconfig.h` l.1–5, l.278–279; project-configuration-guide.rst l.58 ("When the configuration is being saved … sdkconfig.h and sdkconfig.cmake") |
| A setting reaches the program only through a build ("a new setting needs a new build") | settings become `#define`s in `sdkconfig.h`, compiled into the program (above); `tools/cmake/kconfig.cmake` (sdkconfig and sdkconfig.h are configure dependencies of the build) |
| Default log level Warning: the program's start-up lines (cpu_start, app_init, heap_init, spi_flash I lines, main_task) and your `short press` / `long press` info lines are gone; the one line left after the bootloader is `W (1504) spi_flash: Detected size(4096k) larger than the size in the binary image header(2048k). Using the size in the binary image header.` | lab `logs/w.log` vs `logs/p0.log` |
| The boot lines stay: 9 from the chip's ROM (`ets Jul 29 2019 …` … `entry 0x40080644`, l.2–10) and 22 from the bootloader (`I (699) boot: ESP-IDF v6.1 2nd stage bootloader` … `I (882) boot: Disabling RNG early entropy source...`, l.11–32), shown folded as "31 boot lines"; the bootloader has its own setting, **Bootloader config → Log → Bootloader log verbosity** | `logs/w.log` l.2–32 (W line l.33); v6.1 `components/bootloader/Kconfig.log` l.1, l.24–26; `Kconfig.level` l.56–57 help ("the bootloader log level is fixed at compile time to the separate Bootloader log verbosity setting"). On screen only as a folded block's label |
| `esp_log_level_set("*", ESP_LOG_WARN);` as app_main's first line: every start-up line still prints (they come before app_main), then nothing more (even `main_task: Returned from app_main()` is gone) | lab `logs/s.log` (ends with `I (1533) main_task: Calling app_main()`) |
| Flash: a new project is set for **2 MB** (`ESPTOOLPY_FLASHSIZE` default `ESPTOOLPY_FLASHSIZE_2MB`), choices 1 · 2 · 4 · 8 · 16 · 32 · 64 · 128 MB, under `Serial flasher config → Flash size` | v6.0.2 `components/esptool_py/Kconfig.projbuild` l.1 `menu "Serial flasher config"`, l.112–133; `lab/screens/flasher.txt`, `flashsize.txt` |
| The lab's flash image is 4 MB (`merge-bin --fill-flash-size 4MB`), so QEMU's "chip" has 4 MB: `Detected size(4096k)` | `lab/variants.sh` `run()`; `logs/p0.log` l.54 |
| With Flash size 4 MB: no warning; the bootloader prints `I (729) boot.esp32: SPI Flash Size : 4MB` (2MB before) | `logs/f.log` l.17 vs `logs/p0.log` l.17 |
| `main/Kconfig.projbuild`: project options are defined in a `Kconfig` or `Kconfig.projbuild` in `main`; `menu`/`endmenu`, `config NAME`, `int "prompt"`, `range`, `default`, `help` as in ESP-IDF's blink example | project-configuration-guide.rst l.107; v6.0.2 `examples/get-started/blink/main/Kconfig.projbuild` l.1, l.34–40 (`config BLINK_GPIO int "Blink GPIO number" range … default 8 help …`), `blink_example_main.c` (`#define BLINK_GPIO CONFIG_BLINK_GPIO`) |
| In the menu: `(Top) > Button project`, rows `(2) LED GPIO number (default value)` and `(18) Button GPIO number (default value)` | `lab/screens/proj.txt` |
| `config LED_GPIO` → `CONFIG_LED_GPIO` in sdkconfig and `#define CONFIG_LED_GPIO 2` in sdkconfig.h | `sdkconfig.k0` l.735–740 (`# Button project` … `CONFIG_LED_GPIO=2`, `CONFIG_BUTTON_GPIO=18`); `b-k0/config/sdkconfig.h` l.278–279 |
| Range 0–33: GPIO 34–39 are input only (no output) and have no pull-up | gpio FACTS l.125; gpio-input FACTS l.88 |
| Entering a number opens a box `LED GPIO number (int)` · `Range: from 0 to 33` | `lab/screens/typed34.txt` (+ the PNG rendered from its SVG) |
| Typing 34: `Invalid value` / `34 is outside the range 0 to 33` / `Press any key to continue.`; the setting keeps its old value | `lab/screens/led34.txt`; `esp_menuconfig/formatting.py` l.226–231; screens after the dialog show `(2)` still |
| The friend's values: `(4) LED GPIO number`, `(19) Button GPIO number` (no "(default value)") | `lab/screens/led4.txt`, `btn19.txt` |
| `?` shows the help: `Name: BUTTON_GPIO … Help: The GPIO pin your button is wired to. … Default: - 18` | `lab/screens/info.txt` |
| A value outside the range in a file is dropped at build time: `NOTE: user value 34 on the int symbol LED_GPIO … ignored due to being outside the active range ([0, 33]) -- falling back on defaults` | `logs/k3-build.log` (not on screen; backs "the menu keeps the old value" being safe) |
| The run with the friend's settings: `I (1504) button: LED on GPIO 4, button on GPIO 19`, presses as before | `logs/k1.log` l.57–63 (k1 = CONFIG_ pins + `cfg/friend`) |
| The first try (`#define LED GPIO_NUM_4`, `BUTTON GPIO_NUM_19` edited into main.c) prints the same: `I (1526) button: LED on GPIO 4, button on GPIO 19` | `logs/p1.log` l.57 |
| Your version (2 / 18): `I (1552) button: LED on GPIO 2, button on GPIO 18` | `logs/p0.log` l.57 |
| espressif/button's menu: `(Top) > Component config > IoT Button`, `(1500) BUTTON LONG PRESS TIME (MS) (default value)` among 8 settings | `lab/screens/iot.txt`; the component's `Kconfig` l.1 `menu "IoT Button"`, l.22–25 `config BUTTON_LONG_PRESS_TIME_MS int "BUTTON LONG PRESS TIME (MS)" range 500 5000 default 1500` (4.2.3, managed_components). A component's `Kconfig` goes under Component config (build-system.rst l.739) |
| `long_press_time`: "Trigger time(ms) for long press, if 0 default to BUTTON_LONG_PRESS_TIME_MS" — the struct's value wins, 0 means the setting | espressif__button 4.2.3 `include/button_types.h` l.28; `iot_button.c` l.98 `LONG_TICKS (CONFIG_BUTTON_LONG_PRESS_TIME_MS / TICKS_INTERVAL)`, l.681 `TIME_TO_TICKS(config->long_press_time, LONG_TICKS)` |
| `button_config_t btn_cfg = { 0 };` — every field zero (pointers video: left out = zero) | C: the rest of an initialised struct is zero; lab l0 builds without a warning |
| Left out, default 1500: the long press lands 1.5 s into the hold: (6025 − 1525) − 3000 = 1500 ms → `I (6025) button: long press: blink` (app_main at 1525; the log clock = the time at the scheduler's start + its tick count, logging FACTS; the hold starts at tick 3000) | `logs/l0.log` l.56–57, l.62 |
| Set to 1000 in the menu (struct still `{ 0 }`): `I (5536) button: long press: blink` ((5536 − 1536) − 3000 = 1000 ms into the hold) | `logs/l1.log` l.56–57, l.62 |
| `sdkconfig.defaults`: "used when creating a new config from scratch, or when any new config value hasn't yet been set in the sdkconfig file"; preferred when the project is under version control | build-system.rst l.1087; kconfig/index.rst l.14; project-configuration-guide.rst l.20, l.24–30 (load order: Kconfig → sdkconfig.defaults → sdkconfig) |
| Delete sdkconfig → the next build makes a new one from the Kconfig defaults (+ sdkconfig.defaults) | the same; every lab variant starts without an sdkconfig (p0: all defaults) |
| `idf.py save-defconfig` writes only the changed settings: `# This file was generated using idf.py save-defconfig or menuconfig [D] key. It can be edited manually.` / `# Espressif IoT Development Framework (ESP-IDF) 6.1.0 Project Minimal Configuration` / `#` / `CONFIG_ESPTOOLPY_FLASHSIZE_4MB=y` / `CONFIG_BUTTON_LONG_PRESS_TIME_MS=1000` | `logs/d-save.log`; = `lab/sdkconfig.defaults` |
| A fresh copy with that file: `I (735) boot.esp32: SPI Flash Size : 4MB`, long press at `I (5568)` (start 1568 → (5568 − 1568) − 3000 = 1.0 s into the hold), sdkconfig has `CONFIG_ESPTOOLPY_FLASHSIZE_4MB=y` and `CONFIG_BUTTON_LONG_PRESS_TIME_MS=1000` | `logs/z.log` l.17, l.55–61; `sdkconfig.z` l.675, l.3487 |
| sdkconfig "may or may not be added to the source control" (so the video only says to keep sdkconfig.defaults with your code) | build-system.rst l.183 |
| **Hand edit (mistake 1):** `CONFIG_LOG_DEFAULT_LEVEL=3` → `2` with the choice line `CONFIG_LOG_DEFAULT_LEVEL_INFO=y` left alone; the next build prints `NOTE: Status: Finished successfully` and writes `CONFIG_LOG_DEFAULT_LEVEL=3` back; sdkconfig.h `#define CONFIG_LOG_DEFAULT_LEVEL 3` | `logs/e-handedit.log` (e2); the number is `default 3 if LOG_DEFAULT_LEVEL_INFO` (`Kconfig.level` l.32–39) |
| (Not on screen) a hand edit of a plain number (long press 1500 → 3000) is kept, with a "Default value … mismatch" note | `logs/e-handedit.log` (e1, e3) — why the video's example is the level number |
| **Typo (mistake 2):** `main.c:9:16: error: 'CONFIG_LED_GIPO' undeclared (first use in this function); did you mean 'CONFIG_LED_GPIO'?` / `9 \| #define LED    CONFIG_LED_GIPO` | `logs/k2-build.log` |
| **Saving isn't building (mistake 3):** the VS Code extension's Flash checks that a build exists (`build` folder, `flasher_args.json`) and flashes it; it does not build. (`idf.py flash` does build first.) | vscode-esp-idf-extension master `src/flash/verify/canFlash.ts` l.46–61 (`buildRequiredBeforeFlash`); v6.0.2 `docs/en/api-guides/tools/idf-py.rst` l.119 ("automatically builds the project if necessary"). The ✗ run on screen is the earlier build's real line (p0) |
| `menuconfig` in the VO: "menu config"; `sdkconfig`: "S D K config" | house `say` spellings (intro m8, components x2) |

## Lab

`lab/` holds the program as the video shows it at the end: `main/main.c` (pins from `CONFIG_LED_GPIO` /
`CONFIG_BUTTON_GPIO`, `#include "sdkconfig.h"`, `btn_cfg = { 0 }`), `main/Kconfig.projbuild`,
`sdkconfig.defaults` (written by `idf.py save-defconfig`), `main/idf_component.yml` + `dependencies.lock`
(espressif/button 4.2.3, copied from the components lab). `lab/variants.sh` copies it to
`/tmp/menuconfiglab/src-<v>` with one change per variant and builds out of tree (`-B`, `-DSDKCONFIG`,
`-DSDKCONFIG_DEFAULTS` for the `cfg/` fragments); runs are 9 s in QEMU with `merge-bin` to 4 MB.
`sim/lab_presses` (lab only, not on screen) wraps `gpio_get_level` for GPIO 18 and 19: short
1000–1200 ms, short 2000–2150, **long 3000–5000** (held 2 s so a 1.5 s long press fires too), short
5600–5800, in scheduler time.

| Variant | Change | Used for | Log |
|---|---|---|---|
| p0 | the program before this video (`#define` pins 2/18, `.long_press_time = 1000`), new project settings | your version; Info baseline; the 2 MB warning | `logs/p0.log` |
| p1 | p0 with the friend's edit 4/19 | the first try ✓ | `logs/p1.log` |
| s | p0 + `esp_log_level_set("*", ESP_LOG_WARN);` first in app_main | the radio can't silence start-up | `logs/s.log` |
| w | p0 + `cfg/warn` (Default log verbosity = Warning) | the Warning run | `logs/w.log` |
| f | p0 + `cfg/flash4mb` | the flash run | `logs/f.log` |
| k0 | CONFIG_ pins, struct 1000 | menus (screenshots), sdkconfig / sdkconfig.h excerpts | `logs/k0.log` |
| k1 | k0 + `cfg/friend` (4 / 19) | the friend's run | `logs/k1.log` |
| k2 | k0 with `CONFIG_LED_GIPO` | mistake 2 | `logs/k2-build.log` |
| k3 | k0 + LED_GPIO 34 in a defaults file | range at build time (not on screen) | `logs/k3-build.log` |
| l0 | the lab's main.c (`{ 0 }`), no defaults | long press from the menu's 1500 | `logs/l0.log` |
| l1 | l0 + `cfg/long1000` | the menu's 1000 | `logs/l1.log` |
| d | lab main.c + flash4mb + long1000, `idf.py save-defconfig` | sdkconfig.defaults | `logs/d-save.log` |
| e1–e3 | hand edits of sdkconfig, rebuilt | mistake 1 (e2) | `logs/e-handedit.log` |
| z | the lab as it is (its sdkconfig.defaults), no sdkconfig yet | a fresh copy | `logs/z.log` |

The menu screenshots: `python lab/screens/shoot.py <build dir> <sdkconfig> <out> '<steps>'` with the
v6.1 Python (Textual 8.2.8 `run_test`, 110 × 34 cells), against `b-k0` (and `b-p0` for `top0`); text
kept in `lab/screens/*.txt`. The k0 / k1 / k3 / z builds were re-run after the button's range was set to
0–33 (it was 0–39 in the first runs; the programs and logs are the same apart from QEMU's timestamps).

QEMU limits said on screen: the presses are simulated; QEMU's flash is 4 MB because the lab's image is;
timestamps differ from a board. Log panels are labelled `recorded in QEMU (ESP32 emulator)`.
