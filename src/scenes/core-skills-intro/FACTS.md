# Core skills intro: facts

**ESP-IDF read: `v6.1`** (local install, `~/.espressif/v6.1/esp-idf`, the newest v6.x on this
machine; `AGENTS.md` allows a newer v6.x), **cross-checked against tag `v6.0.2`** (raw files from
`github.com/espressif/esp-idf` at `v6.0.2`, fetched 29 Nov 2026): every ESP-IDF line quoted below
is the same in both. IDF Monitor: `esp-idf-monitor 1.9.0` (the v6.1 Python environment). The
lab runs on v6.1 in Espressif's QEMU 9.2.2 (`esp_develop_9.2.2_20260417`), machine `esp32`.

The intro shows **no code** (a section intro: no call is pulled apart). What it shows: log lines
from real runs, the names of things, and plain-words definitions.

## ESP-IDF facts

| Claim (screen / VO) | Source (v6.1; same line in v6.0.2 unless noted) |
|---|---|
| A log line reads `<level letter> (<time>) <tag>: <message>`, e.g. `I (1601) button: ready: …` | `components/log/Kconfig` `LOG_VERSION` help: "Output: I (56) boot: chip revision: v3.0"; `docs/en/api-reference/system/log.rst` (v6.0.2) l.181–212: "Level Name: A single letter (I, W, E, D, V) … Tag: Displays a user-defined identifier for the source module"; the lab logs below |
| The time in brackets is milliseconds since the board started (on screen: `ms since start`) | `components/log/include/esp_log_timestamp.h` l.25–38 `esp_log_timestamp()`: "@return timestamp, in milliseconds" (CPU cycles at start-up, then the FreeRTOS tick count). In QEMU the clock runs slower than a board, so the numbers differ from a board's |
| "Each message has a level, which says how serious it is": error, warning, info (and debug, verbose) | `components/log/include/esp_log_level.h` l.21–26: `ESP_LOG_ERROR = 1` "Critical errors…", `ESP_LOG_WARN = 2` "Error conditions from which recovery measures have been taken", `ESP_LOG_INFO = 3` "Information messages which describe normal flow of events", `ESP_LOG_DEBUG = 4`, `ESP_LOG_VERBOSE = 5` |
| The level letters: `E` error, `W` warning, `I` info | `components/log/include/esp_log.h` l.77–81: `ESP_LOGE` → `ESP_LOG_ERROR`, `ESP_LOGW` → `ESP_LOG_WARN`, `ESP_LOGI` → `ESP_LOG_INFO`; log.rst "Level Name" |
| "a tag, which says which part of the program wrote it": `button` (your code) vs `gpio` (ESP-IDF's GPIO driver) | log.rst l.117–125: "In each C file that uses the logging functionality, define the TAG variable. `static const char* TAG = "MyModule";`"; `components/esp_driver_gpio/src/gpio.c` l.324 `ESP_LOGE(GPIO_TAG, "io_num=%d can only be input", gpio_num);` (the `gpio` tag in the lab's v1 log) |
| In the monitor, info lines are green, warnings yellow, errors red (the colours on screen) | `esp_idf_monitor/base/serial_handler.py` l.178–183 (esp-idf-monitor 1.9.0): `I` → `ANSI_GREEN`, `W` → `ANSI_YELLOW`, `E` → `ANSI_RED`. ESP-IDF itself leaves colour off by default because the monitor adds it: `components/log/Kconfig.format` l.3–5 `config LOG_COLORS … default n` ("colors are added in IDF Monitor"). The same three colours are ESP-IDF's own: `esp_log_color.h` `LOG_COLOR_E` red, `LOG_COLOR_W` yellow, `LOG_COLOR_I` green (v6.0.2 l.104–106) |
| "every ESP-IDF call hands back a result, called an esp_err_t" | `components/esp_common/include/esp_err.h` l.19 `typedef int esp_err_t;`; the GPIO output video (p3: "Every ESP-IDF call hands back a result like this when it is done") and `gpio/FACTS.md`. Most ESP-IDF calls return `esp_err_t`; not literally every one (`gpio_get_level` returns `int`, as the GPIO input video shows). **The VO says "an ESP-IDF call", see the script** |
| `ESP_OK` = nothing went wrong | `esp_err.h` l.22 `#define ESP_OK 0 /*!< esp_err_t value indicating success (no error) */` |
| An error code has a name: `ESP_ERR_INVALID_ARG` (an argument was wrong) | `esp_err.h` l.26 `#define ESP_ERR_INVALID_ARG 0x102 /*!< Invalid argument */`; `esp_err_to_name()` l.58 turns the code into its name (the lab's v1 line) |
| The default log level is Info: info, warning and error messages show; debug and verbose don't | `components/log/Kconfig.level` l.3–5 `choice LOG_DEFAULT_LEVEL … default LOG_DEFAULT_LEVEL_INFO`; l.32–39 levels 0–5 |
| menuconfig: the setting "Default log verbosity" (choices No output · Error · Warning · Info · Debug · Verbose), under Component config → Log → Log Level | `components/log/Kconfig` l.1 `menu "Log"`, l.49 `rsource "./Kconfig.level"`; `Kconfig.level` l.1 `menu "Log Level"`, l.4 `bool "Default log verbosity"`, l.19–29 the choices |
| Set to Warning, the info lines are gone from the monitor and the warning stays | lab run `warn` (below): the same program built with `CONFIG_LOG_DEFAULT_LEVEL_WARN=y` prints only its `W` line; `Kconfig.level` help l.12–15: "this setting limits which log statements are compiled into the program" |
| A setting "gets built into your program" | `Kconfig.level` help (above: "compiled into the program"); `docs/en/api-guides/kconfig/project-configuration-guide.rst` (v6.0.2) l.18–30, 58: the values are stored in `sdkconfig` and saved as `sdkconfig.h`, "The values in these files can be used in C code" |
| menuconfig is opened with `idf.py menuconfig`, or in VS Code with the ESP-IDF extension's **SDK Configuration Editor** ("equivalent to idf.py menuconfig") | `project-configuration-guide.rst` l.22, 32–35 ("The most common way is to use the `idf.py menuconfig` command … Alternatively, IDE plugins"), l.40–42 (the VS Code extension's Project Configuration Editor); `vscode-esp-idf-extension` README (master, fetched 29 Nov 2026) l.74 "**ESP-IDF: SDK Configuration Editor** command … where you can modify the ESP-IDF project settings", l.163–164 "This is equivalent to **idf.py menuconfig**". **Not on screen** (the intro names menuconfig only) |
| A component is a package of code you add to your project; ESP-IDF itself is built from components | `docs/en/api-guides/build-system.rst` (v6.0.2) l.298 "A component is any directory in the COMPONENT_DIRS list which contains a CMakeLists.txt file"; the lab's `main/CMakeLists.txt` `idf_component_register(…)` (your own code is the `main` component) |
| The registry: Espressif's online catalogue of components, the **ESP Component Registry** at `components.espressif.com` | `docs/en/api-guides/tools/idf-component-manager.rst` (v6.0.2) l.7–9: "It can source components either from the ESP Component Registry <https://components.espressif.com> … A list of components can be found on https://components.espressif.com/" |
| A component from the registry is added with `idf.py add-dependency` (downloaded on the next build) | `idf-component-manager.rst` l.24–32 (`idf.py add-dependency example/cmp`; "adds dependencies to your project explicitly from the ESP Component Registry"), l.42–44 (downloads to `managed_components`). **Not on screen** |
| The catalogue tiles on screen: `espressif/button`, `espressif/led_strip`, `espressif/knob`, `espressif/cjson`, `espressif/mdns`, `espressif/esp-dsp` | each page fetched 29 Nov 2026 from `components.espressif.com/components/<name>` (HTTP 200; titles "espressif/button • v4.2.3", "led_strip • v3.1.1", "knob • v1.1.0", "cjson • v1.7.19~2", "mdns • v1.15.1", "esp-dsp • v1.8.2"). Names only; only `button` is described |
| ESP-IDF code is written in C | setup-intro a6 ("in the C programming language"); every ESP-IDF example is C |

## The want: someone has already written the short-press / long-press code

| Claim (screen / VO) | Source |
|---|---|
| "Telling a short press from a long one takes careful code, but someone has already written it": the `espressif/button` component on the registry spots single clicks, double clicks and long presses | `components.espressif.com/components/espressif/button` (v4.2.3, fetched 29 Nov 2026; page lists "long press start / hold / up", "single click"); its README (`espressif/esp-iot-solution` `components/button/README.md`, master): events "Button single click … Button long press start …", "every press event can have its own callback", "idf.py add-dependency "espressif/button=*"" |
| It fits every skill on the map (background for the mapping, **not said as a promise**): it returns `esp_err_t`; it takes its settings in structs passed by pointer; your function is a callback; it's a component from the registry; its long-press time is a menuconfig setting | `components/button/include/button_gpio.h` l.53 `esp_err_t iot_button_new_gpio_device(const button_config_t *button_config, const button_gpio_config_t *gpio_config, button_handle_t *ret_button);`; `iot_button.h` l.16 `typedef void (* button_cb_t)(void *button_handle, void *usr_data);`, l.107 `esp_err_t iot_button_register_cb(…, button_cb_t cb, …)`; `components/button/Kconfig` l.22–25 `config BUTTON_LONG_PRESS_TIME_MS … default 1500` |
| A long press = held for 1.5 s (the lab program's threshold) | the button component's default above (`BUTTON_LONG_PRESS_TIME_MS` 1500). On screen only as the struct example `long press: 1500 ms` |
| The struct example on screen: the button's settings `pin: 18`, `pressed: 0` (low), `long press: 1500 ms` | the module's button on GPIO 18 to ground (`gpio-input/FACTS.md`; pressed reads 0); the component's `button_gpio_config_t` has `gpio_num` and `active_level`, `button_config_t` has `long_press_time` (`button_gpio.h`, `iot_button.h`, master). The picture is plain words, not the component's field names |

## Plain-words definitions (no ESP-IDF source needed)

| Term | Definition used | Where it comes from |
|---|---|---|
| core skills | the everyday tools of ESP-IDF; like a knife and a pan in a kitchen | this intro (course order, `AGENTS.md`: module 2 "Core skills") |
| logging | your program writes short messages about what it's doing, and you read them in the monitor | log.rst (logging library: "log messages") |
| monitor | shows what the board prints | first-project (monitor = shows what the board prints) |
| primer | a short lesson | everyday English (a first book of instruction) |
| struct | keeps a group of settings together under one name | C: a structure groups members of different types under one name |
| pointer | tells a call where in memory to find them | C: a pointer holds the address of an object |
| function | a named block of code | first-project (t3: "a function = a named block of code") |
| callback | one of your own functions that you hand over, so other code can run it for you when something happens | general C usage; the button component's `button_cb_t` (above) |
| component | a package of ready-made code that you add to your project | build-system.rst (above), the registry |
| registry | Espressif's online catalogue of components | idf-component-manager.rst (above) |
| setting | a choice that gets built into your program | project-configuration-guide.rst (above) |
| module | a group of videos on one topic | setup-intro h1, basic-gpio-intro m1 |
| build (the module part) | you watch an AI agent write a small app from a prompt that uses these skills, and run it on the real board | `AGENTS.md` "Each module is taught in three parts … 2. Build"; basic-gpio-intro m5 |

## What the learner has seen (the intro assumes only this)

- `printf` (first-project; gpio-input's count; basic-gpio-build prompt 2), the monitor (first-project).
- `ESP_OK`, "every ESP-IDF call hands back a result", `ESP_ERR_INVALID_ARG`, `ESP_ERROR_CHECK`, an `E (…) gpio: io_num=34 can only be input` line "in the log", `esp_err_t` "the kind of result it returns" (gpio p3, s4, s5, d4); `gpio_get_level` returns a plain int (gpio-input g2).
- The AI agent and a prompt (setup-intro, ai-agents, install-pi); the build part of a module (basic-gpio-intro m5).
- Not yet: `ESP_LOGx`, tags, levels, structs, pointers, callbacks, components, the registry, menuconfig.

## Lab (QEMU)

`lab/` (`main/main.c`): the Basic GPIO button-and-LED program grown into the want: a short press
switches the LED, a long press (1.5 s) makes it blink, and it logs what it saw under the tag
`button`. QEMU has no button, so a script of presses replaces `gpio_get_level` (labelled on
screen `· the presses are simulated`). Build: v6.1 defaults (`-Og`, Picolibc), out of tree in
`/tmp/cslab/<n>`, `merge-bin` to 4 MB, `qemu-system-xtensa -machine esp32` for 20 s.
Logs in `lab/logs/` (`\r` and blank lines stripped).

- **v0** (`-DLAB_VARIANT=0`), `logs/v0.log` l.57–61, the want's monitor and the logging view:
  ```
  I (1601) button: ready: LED on GPIO 2, button on GPIO 18
  I (2801) button: short press: LED on
  I (3751) button: short press: LED off
  W (4221) button: press of 20 ms is too short, ignored
  I (6101) button: long press: LED blinking
  ```
- **v1** (`-DLAB_VARIANT=1`, the LED on GPIO 34), `logs/v1.log` l.57–58, the want's error and the esp_err_t view:
  ```
  E (1523) gpio: io_num=34 can only be input
  E (1523) button: LED setup failed: ESP_ERR_INVALID_ARG
  ```
- **warn** (v0 built with `sdkconfig.warn`: `CONFIG_LOG_DEFAULT_LEVEL_WARN=y`), `logs/warn.log` l.34, the menuconfig view:
  ```
  W (6740) button: press of 20 ms is too short, ignored
  ```
  (The `button` info lines and ESP-IDF's own `I` start-up lines are gone; the bootloader's lines,
  which have their own setting, remain at the top of the log.) The time differs from v0's 4221:
  QEMU's clock, not the program.

The panels are paced to the VO (they say nothing about time) and labelled
`recorded in QEMU (ESP32 emulator) · the presses are simulated`.
