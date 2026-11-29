# Components and the registry: facts

**ESP-IDF read: `v6.1`** (local install, `~/.espressif/v6.1/esp-idf`, the newest v6.x on this
machine; `AGENTS.md` allows a newer v6.x), **cross-checked against tag `v6.0.2`** (raw files from
`github.com/espressif/esp-idf` at `v6.0.2`, fetched 29 Nov 2026): `docs/en/api-guides/build-system.rst`
and `docs/en/api-guides/tools/idf-component-manager.rst` say the same in both (the component manager
page is byte-identical; build-system line numbers below are v6.0.2's). Toolchain GCC 15.2.0
(`esp-15.2.0_20251204`), IDF Component Manager as shipped with v6.1 (lock-file format `version: 3.0.0`).
The labs run on v6.1 in Espressif's QEMU 9.2.2 (`esp_develop_9.2.2_20260417`), machine `esp32`.
The registry component: **`espressif/button` 4.2.3** (latest on 29 Nov 2026), read from the copy the
lab's build downloaded (`managed_components/espressif__button/`).

What the video shows: folders, `CMakeLists.txt` files, a header, build errors, the
`add-dependency` output, the build's download lines and two monitor runs. No ESP-IDF source.

## Components (build-system.rst, v6.0.2)

| Claim (screen / VO) | Source |
|---|---|
| A component is a folder with a `CMakeLists.txt` in it | build-system.rst l.298 "A component is any directory in the `COMPONENT_DIRS` list which contains a `CMakeLists.txt` file." |
| The project's `components` folder holds your own components; the build finds them there | l.191 "Optional "components" directory contains components that are part of the project … useful for structuring reusable code" |
| `main` is a component (its folder has its own `CMakeLists.txt`) | l.193 ""main" directory is a special component that contains source code for the project itself … we recommend grouping most into components instead of putting them all in "main"" |
| main's `CMakeLists.txt` in a new VS Code project: `idf_component_register(SRCS "main.c" INCLUDE_DIRS ".")` | `vscode-esp-idf-extension` `templates/template-app/main/CMakeLists.txt` (master, fetched 29 Nov 2026), the template behind "Create New Empty Project" (first-project); ESP-IDF's own `tools/templates/sample_project/main/CMakeLists.txt` (v6.1) is the same |
| `idf_component_register` registers a component; `SRCS` = the files to compile; `INCLUDE_DIRS` = the folders with headers other components may include; `REQUIRES` = the other components it needs | l.335–345 (minimal component CMakeLists): "`SRCS` is a list of source files … compiled into the component library", "`INCLUDE_DIRS` is a list of directories to add to the global include search path for any component which requires this component, and also the main source files", "`REQUIRES` … declare what other components this component will use" |
| "the main component can use every component in the build, without listing them" | l.599 "The component named `main` is special because it automatically requires all other components in the build. So it's not necessary to pass `REQUIRES` or `PRIV_REQUIRES` to this component." (the template's main/CMakeLists.txt lists neither) |
| `REQUIRES` = the components your **header** includes; anyone who includes your header gets them too | l.464 "`REQUIRES` should be set to all components whose header files are #included from the *public* header files of this component."; l.530 (car example): "This makes sure that any other component which includes car.h will be able to recursively include the required engine.h also." |
| `PRIV_REQUIRES` = components only your `.c` files use; they stay inside | l.466 "`PRIV_REQUIRES` should be set to all components whose header files are #included from *any source files* in this component, unless already listed in `REQUIRES`"; l.553 ("this is a private dependency … not needed to include engine.h") |
| A few components every component gets without asking (FreeRTOS, logging…): why `button_helper.c` needs no line for `freertos/task.h` | l.604–609 "every component automatically requires some "common" IDF components … cxx, esp_libc, freertos, esp_hw_support, heap, log, soc, hal, esp_rom, esp_common, esp_system, xtensa/riscv" (not on screen: the VO doesn't go there) |
| The GPIO driver is a component of its own, `esp_driver_gpio`, not a common one (so leaving `REQUIRES` out breaks the build) | the list above; `components/esp_driver_gpio/` (v6.1 and v6.0.2); lab h2 below |
| ESP-IDF itself is built from components: this project's build lists 145, of which 143 are ESP-IDF's own (plus `main` and `button_helper`) | lab h2 build log, the `-- Components:` line (145 names; counted). On screen: the names, with `esp_driver_gpio`, `log`, `freertos`, `main`, `button_helper` lit; VO "over a hundred and forty". v6.1's `components/` folder has 146 component folders (`ls`), not all are in every build |
| The `#include` of `freertos/task.h` etc. in `button_helper.c`: FreeRTOS headers need no `REQUIRES` | common requirements, above |
| VS Code: **ESP-IDF: Create New ESP-IDF Component** makes a component folder from a template (a `.c` file, an `include` folder, a `CMakeLists.txt` with `SRCS` and `INCLUDE_DIRS`) | `vscode-esp-idf-extension` README (master, fetched 29 Nov 2026) l.219–220 "Create New ESP-IDF Component · Create a new component in the current directory based on ESP-IDF component template"; `templates/new_component/{CMakeLists.txt, new_component.c, include/}`, CMakeLists `idf_component_register(SRCS "new_component.c" INCLUDE_DIRS "include")` |

## The header and the declaration (C, plain words)

| Claim | Source |
|---|---|
| A header is the file you include to use something (re-said from the pointers video) | c-pointers-structs s4 ("Its header, gpio.h, the file you include to use it") |
| A declaration = the function's first line with a semicolon instead of the body: its name, what it takes, what it returns. With it, other files can call the function; the body is compiled once, in its own `.c` | C (C23 §6.7.7 function declarators; any C text). Lab h0: without a declaration in sight, GCC 15 stops: `implicit declaration of function 'watch_button'` (an error by default since GCC 14) |
| `#pragma once`: the header is read only once, even if it's included twice | GCC manual "Alternatives to Wrapper #ifndef" (`#pragma once` … "the file will not be read again"); every header of `espressif/button` starts with it (`iot_button.h` l.6, `button_gpio.h` l.6) |
| The header includes `driver/gpio.h` because the declaration uses `gpio_num_t` | `gpio_num_t` is defined in ESP-IDF's GPIO headers (`components/esp_hal_gpio/include/hal/gpio_types.h` via `driver/gpio.h`); lab h2 shows the include failing in the header |
| `typedef void (*press_cb_t)(void *arg);` and `watch_button(...)` as in the callbacks video | `/tmp/briefs-core/BUTTON_HELPER_API.md` (the parent's decision, 29 Nov 2026) and `src/scenes/c-callbacks/timeline.ts` `CODE_BTN` / `CODE_MINE` (the callbacks video's code as shown): long press on reaching `held == 1000` (1 s), short press on release under 1 s |
| The button code is 24 lines (typedef + watch_button, with a blank line) | c-callbacks `CODE_BTN` (24 entries) |

## The registry and the component manager

| Claim (screen / VO) | Source |
|---|---|
| The **ESP Component Registry**, `components.espressif.com`: Espressif's online catalogue of components (the intro's words) | `idf-component-manager.rst` (v6.0.2 = v6.1) l.7–9: "It can source components either from the ESP Component Registry <https://components.espressif.com> … A list of components can be found on https://components.espressif.com/"; core-skills-intro m7 |
| The page for `espressif/button`: version **4.2.3**, "GPIO and ADC and Matrix button driver", and the command `idf.py add-dependency "espressif/button^4.2.3"` | `components.espressif.com/components/espressif/button` fetched 29 Nov 2026: title "espressif/button • v4.2.3", "Latest", "GPIO and ADC and Matrix button driver", "To add this component to your project, run: idf.py add-dependency "espressif/button^4.2.3"", "Downloaded in total 2.6M times". Registry API `api/components/espressif/button`: newest version 4.2.3 (27 Oct 2026). The tiles beside it are the intro's six names (core-skills-intro FACTS) |
| `idf.py add-dependency` adds a component from the registry to `main` by default | idf-component-manager.rst l.24 ("By default, dependencies are added to the main component"; "adds dependencies to your project explicitly from the ESP Component Registry"); lab r0 output below |
| `espressif/button` = publisher (namespace) / name | idf-component-manager.rst l.24 "`namespace/name` is the name of the component" |
| `^4.2.3` = 4.2.3 or any newer 4.x, never 5 | IDF Component Manager docs, Versioning (`docs.espressif.com/projects/idf-component-manager/en/latest/reference/versioning.html`, fetched 29 Nov 2026): "Compatible major release clauses always use the ^ operator … ^1.2.3 is equivalent to >=1.2.3,==1.*" |
| "version 5 may change how you call it" | same page, Version Number Fields: "Major · There are incompatible API changes between two major versions." |
| It writes `main/idf_component.yml`, the list of components main needs: `espressif/button: ^4.2.3` | lab r0: `NOTE: Created ".../button_project/main/idf_component.yml"`, `NOTE: Successfully added dependency "espressif/button": "^4.2.3" to component "main"`; the file (kept as `lab/registry/main/idf_component.yml`) ends `espressif/button: ^4.2.3`, under the template's commented examples and `idf: version: '>=4.1.0'` |
| Nothing is downloaded until the next build; the build reads the list and downloads to `managed_components/`, and writes `dependencies.lock` | idf-component-manager.rst l.40–44 ("When CMake configures the project … Creates a dependencies.lock file in the root of the project … Downloads all dependencies to the managed_components directory"); lab r0 build log l.21–27 |
| The build processes three: `espressif/button (4.2.3)`, `espressif/cmake_utilities (1.4.1)`, `idf (6.1.0)` | lab r0 build log: `NOTE: Processing 3 dependencies:` / `NOTE: [1/3] espressif/button (4.2.3)` / `NOTE: [2/3] espressif/cmake_utilities (1.4.1)` / `NOTE: [3/3] idf (6.1.0)`. `cmake_utilities` is in the button component's own `idf_component.yml` (`dependencies: cmake_utilities: '*'`); `idf` is ESP-IDF itself (lock: `idf: source: type: idf, version: 6.1.0`) |
| `dependencies.lock` holds the exact versions (button 4.2.3) | lab `registry/dependencies.lock` (written by the r0 build): `espressif/button: … version: 4.2.3`; build-system.rst l.185 "contains the list of all managed components, and their versions … should never be edited manually!"; ICM docs, Dependencies.lock File: "contains the exact versions of the components selected during dependency resolution … ensures reproducible builds by locking component versions so that future builds use the same versions" |
| Keep `idf_component.yml` and `dependencies.lock` in git; leave `managed_components` out (the build downloads it again) | ICM docs, Dependencies.lock File (fetched 29 Nov 2026): "If your project includes only ESP Component Registry Dependencies or Git Dependencies, it is recommended to check in the dependencies.lock file to version control. This ensures that all developers use consistent component versions"; build-system.rst l.197 "The "managed_components" directory is usually not versioned in Git"; the VS Code template's `.gitignore` lists `managed_components/` (`templates/.gitignore`, master) |
| Don't edit files in `managed_components`: a fresh download brings back the original; to change a component, copy it into `components` | build-system.rst l.197 "Users should avoid manually modifying the contents of the "managed_components" directory. If alterations are needed, the component can be copied to the `components` directory."; idf-component-manager.rst l.46 "not supposed to be modified by a user". **Lab r2/r2b:** an edit in `managed_components/espressif__button/iot_button.c` survived a rebuild and a reconfigure with the same lock (the component manager didn't overwrite it), so the VO says the edit is lost when the folder is downloaded again (it isn't in git), not that the next build reverts it |
| The button component's own `CMakeLists.txt`: `INCLUDE_DIRS include interface`, `REQUIRES esp_driver_gpio` (its header `button_gpio.h` includes `driver/gpio.h`), `PRIV_REQUIRES esp_timer` (only its code uses the timer) | `managed_components/espressif__button/CMakeLists.txt` (4.2.3): `set(PRIVREQ esp_timer)`, on IDF ≥ 5.3 `set(REQ esp_driver_gpio)`, `idf_component_register(SRCS ${SRC_FILES} INCLUDE_DIRS include interface REQUIRES ${REQ} PRIV_REQUIRES ${PRIVREQ})` (+ `esp_adc` appended to REQ on IDF ≥ 5.0); `include/button_gpio.h` l.9 `#include "driver/gpio.h"`; `iot_button.c` uses `esp_timer_create` / `esp_timer_start_periodic` (l.690–699). **On screen simplified** to the two lines that matter (labelled `simplified`): the real file builds REQ in variables and also requires `esp_adc` |

## espressif/button 4.2.3: what the code on screen does

| Claim (screen / VO) | Source (`managed_components/espressif__button/`, 4.2.3) |
|---|---|
| Two headers: `iot_button.h` (the button calls) and `button_gpio.h` (a button on a GPIO) | `include/iot_button.h`, `include/button_gpio.h`; the lab's main.c includes both |
| `button_config_t` has `long_press_time` and `short_press_time` (ms); 0 = the default | `include/button_types.h` l.27–30 "Trigger time(ms) for long press, if 0 default to BUTTON_LONG_PRESS_TIME_MS" |
| `.long_press_time = 1000` = one second, the same as the helper's `held == 1000` | the lab's main.c; c-callbacks `CODE_BTN` |
| Left out, `short_press_time` is 0 → the default 180 ms | struct rule (pointers video: left out = 0); `Kconfig` `BUTTON_SHORT_PRESS_TIME_MS default 180`; `iot_button.c` l.682 `TIME_TO_TICKS(config->short_press_time, SHORT_TICKS)` |
| `button_gpio_config_t` has `gpio_num` and `active_level` ("gpio level when press down") → `.active_level = 0` because pressed reads 0 | `include/button_gpio.h` l.20–27; active low from gpio-input (g4) |
| It sets the pin up itself: an input, with the pull-up on (because the active level is 0) | `button_gpio.c` l.126–142: `gpio_conf.mode = GPIO_MODE_INPUT`, `if (!disable_pull) { if (active_level) pull-down else pull_up_en = GPIO_PULLUP_ENABLE }`, `gpio_config(&gpio_conf)` |
| `iot_button_new_gpio_device(&btn_cfg, &gpio_cfg, &btn)`: both structs by address, and the address of a handle it fills in; returns `esp_err_t` | `include/button_gpio.h` l.53 `esp_err_t iot_button_new_gpio_device(const button_config_t *button_config, const button_gpio_config_t *gpio_config, button_handle_t *ret_button);` "@param[out] ret_button Handle to the newly created GPIO button device" |
| A handle = the name of your button that the other calls take (plain words; it's a pointer to the component's own struct) | `include/button_types.h` l.21 `typedef struct button_dev_t *button_handle_t;`; `iot_button_register_cb(button_handle_t btn_handle, …)` |
| `iot_button_register_cb(btn, BUTTON_SINGLE_CLICK, NULL, toggle, &led)`: which button, which event, extra settings (NULL = none), your function, your arg | `include/iot_button.h` l.107 `esp_err_t iot_button_register_cb(button_handle_t btn_handle, button_event_t event, button_event_args_t *event_args, button_cb_t cb, void *usr_data);`; `event_args` is only for long-press times / click counts (l.53–69) |
| Its callbacks take two arguments: which button, then your arg | `include/iot_button.h` l.16 `typedef void (* button_cb_t)(void *button_handle, void *usr_data);` |
| Leave toggle and blink with one argument and the build stops: `passing argument 4 of 'iot_button_register_cb' from incompatible pointer type` | lab r3 build log (below) |
| Events on screen: single click, long press start (the list has more: double click, multiple click, long press hold/up…) | `include/iot_button.h` l.33–47 `button_event_t`; registry page "List of supported events" |
| `BUTTON_LONG_PRESS_START` fires while the button is still held, once it has been held for the long press time | `iot_button.c` l.154–169 (`PRESS_UP_CHECK`: `else if (btn->ticks >= btn->long_press_ticks) { … BUTTON_LONG_PRESS_START`) |
| `BUTTON_SINGLE_CLICK` fires a moment after you let go (the short press time, 180 ms, plus the debounce): it waits to see whether a second click is coming | `iot_button.c` l.147–152 (release → `PRESS_REPEAT_DOWN_CHECK`), l.173–186 (`else if (btn->ticks > btn->short_press_ticks) { if (btn->repeat == 1) … BUTTON_SINGLE_CLICK`); a second press in that time counts as a repeat (double click). Lab: release at 1200 ms → logged ~190 ms later than the helper's line (below) |
| "the component checks the button every five milliseconds, in the background" | `Kconfig` `BUTTON_PERIOD_TIME_MS default 5` ("Button scan interval"); `iot_button.c` l.690–699 a periodic `esp_timer` (`esp_timer_start_periodic(…, TICKS_INTERVAL * 1000U)`), started by the first `iot_button_create`. "in the background" = in ESP-IDF's timer task; the VO names no timer |
| So app_main can return (it does: `Returned from app_main()`), unlike `watch_button`, which never returns | lab r1 log; BUTTON_HELPER_API.md ("Never returns") |
| `static` keeps `led` alive after app_main returns (the callbacks get its address later) | C: an object declared `static` inside a function has static storage duration (lives for the whole program); without it, `led` would be on app_main's stack, which is gone once app_main returns (pointers video: "the function ends, its boxes are cleared away", c-pointers-structs c7). Not demonstrated in the lab (undefined behaviour) |
| It logs its version at start: `I (1524) button: IoT Button Version: 4.2.3` (its own tag is also `button`) | `iot_button.c` l.674 `ESP_LOGI(TAG, "IoT Button Version: %d.%d.%d", …)`; `static const char *TAG = "button"` in iot_button.c; lab r1 |
| "It can spot a double click" (the helper can't) | `button_event_t` `BUTTON_DOUBLE_CLICK` (l.39); the helper only knows short and long |
| blink waits 200 ms inside the callback (as in the callbacks video) | c-callbacks `CODE_MINE`; with the component, callbacks run in the timer task, so a 200 ms wait pauses the button scan for 200 ms (not said; blink is unchanged from the callbacks video, which calls 200 ms short) |

## What the learner has seen (this video assumes only this)

- Basic GPIO (`gpio_reset_pin`, `gpio_set_direction`, `gpio_set_pull_mode`, `gpio_get_level`, `gpio_set_level`, active low, `vTaskDelay`).
- First project: `CMakeLists.txt` "a project" (tour1), main/ → main.c, `#include` brings in ready-made code, build/flash/monitor; the VS Code ESP-IDF extension and its commands.
- Logging (`ESP_LOGI`, `TAG`, `esp_err_t`, `ESP_ERROR_CHECK`).
- Pointers and structs (`&`, `*`, struct, field, designated initialisers, left out = 0, `gpio_config_t`, header = "the file you include to use it", `const`, `->`, "the function ends, its boxes are cleared away").
- Callbacks (`press_cb_t`, `watch_button(BUTTON, toggle, blink, &led)`, `void *arg`, `led_t`, a function's name is its address, incompatible pointer type, keep callbacks short).
- The intro's map card: "a component is a package of ready-made code that you add to your project, and the registry is Espressif's online catalogue of them."
- **Not yet:** git (defined in one line), CMake beyond "CMakeLists = a project", `static` (defined in one line), handles, menuconfig (only "Next up").

## Plain-words definitions used

| Term | Definition on screen | Picture |
|---|---|---|
| component | a folder of code with its own CMakeLists.txt; "a package of code that you add to your project" (intro) | a boxed gadget: label, leaflet, "batteries required" |
| CMakeLists.txt (a component's) | the label: what's inside, what others may use, what else it needs | the box's label |
| the last step of the build | joins all the compiled pieces into one program | pieces → one program |
| header | the file you include to use something (pointers video) | the leaflet |
| declaration | a function's first line with a semicolon: its name, what it takes, what it gives back | the leaflet's line |
| `#pragma once` | read this file only once | |
| SRCS / INCLUDE_DIRS / REQUIRES / PRIV_REQUIRES | files to compile / the folder of headers others may include / what your header needs / what only your code needs | box contents / leaflet / batteries |
| registry | Espressif's online catalogue of components (intro) | catalogue page with tiles |
| version, `^4.2.3` | a number for each release; 4.2.3 or newer, but never 5 | number line 4.2.3 → 4.x ✓, 5 ✗ |
| `idf_component.yml` | the list of components main needs | shopping list |
| `dependencies.lock` | the exact versions the build picked | receipt |
| `managed_components` | the downloaded components | the groceries |
| git | a tool that saves every version of your code | |
| handle | a name for your button that the other calls take | a tag on the button |
| static (inside a function) | keeps the variable alive after the function returns | |

## Lab (QEMU)

`lab/` holds the programs exactly as shown, as source only: `helper/` (your own component),
`registry/` (with `espressif/button`; `main/idf_component.yml` and `dependencies.lock` are the files
the real `add-dependency` and build wrote), and `sim/lab_presses/` (lab only, never on screen).
`lab/variants.sh` builds every variant out of tree in `/tmp/componentslab/` (`-B`, `-DSDKCONFIG`),
each variant a copy with one change, and runs the runnable ones in QEMU for 9 s (`merge-bin` to
4 MB). Defaults: `-Og`, Picolibc, `CONFIG_FREERTOS_HZ=100`.

**QEMU has no button.** `sim/lab_presses` is added only to the runs (`-DEXTRA_COMPONENT_DIRS`): it
links the program with `-Wl,--wrap=gpio_get_level`, so every `gpio_get_level()` call (in
`button_helper.c`, or in the button component) goes to a script of presses on GPIO 18, the same
script as the c-callbacks lab: short 1000–1200 ms · short 2000–2150 · long 3000–4500 · short
5000–5200 (ms since the scheduler started). `main.c` and `button_helper.c` are untouched. On screen:
`recorded in QEMU (ESP32 emulator) · presses simulated`. Build errors are labelled with the variant
and their file paths are shortened (`…/main/main.c`).

- **h0** (the first try: watch_button cut into `main/button_helper.c`, no header, not in SRCS), `logs/h0-build.log`:
  ```
  …/main/main.c: In function 'app_main':
  …/main/main.c:38:5: error: implicit declaration of function 'watch_button' [-Wimplicit-function-declaration]
     38 |     watch_button(BUTTON, toggle, blink, &led);
        |     ^~~~~~~~~~~~
  ```
- **h0b** (h0 plus a header in main/; button_helper.c still not in SRCS), `logs/h0b-build.log`:
  ```
  …/ld: esp-idf/main/libmain.a(main.c.obj):(.literal.app_main+0x8): undefined reference to `watch_button'
  collect2: error: ld returned 1 exit status
  ```
- **h1** (helper/ as shown), `logs/h1.log`: builds; the run prints
  ```
  I (2713) button: short press: LED 1
  I (3663) button: short press: LED 0
  I (5503) button: long press: blink
  I (6713) button: short press: LED 1
  ```
  (the same lines as the c-callbacks lab's v0: `short press: LED 1/0`, `long press: blink`).
- **h2** (REQUIRES left out), `logs/h2-build.log`:
  ```
  In file included from …/components/button_helper/button_helper.c:1:
  …/components/button_helper/include/button_helper.h:2:10: fatal error: driver/gpio.h: No such file or directory
      2 | #include "driver/gpio.h"
        |          ^~~~~~~~~~~~~~~
  compilation terminated.
  ```
  The `-- Components:` line of this build (145 names) is the ESP-IDF list on screen.
- **h3** (INCLUDE_DIRS left out), `logs/h3-build.log`:
  ```
  …/components/button_helper/button_helper.c:1:10: fatal error: button_helper.h: No such file or directory
      1 | #include "button_helper.h"
        |          ^~~~~~~~~~~~~~~~~
  ```
  (button_helper.c can't find its own header either: the include folder is on nobody's list).
- **h4** (PRIV_REQUIRES instead of REQUIRES): builds. Here only `main` includes the header, and main
  gets every component anyway, so the video states the rule (docs) and shows no error for it.
- **r0** (`idf.py add-dependency "espressif/button^4.2.3"` in a fresh `button_project`, then a build), `logs/r0-add.log`, `logs/r0-build.log`:
  ```
  Executing action: add-dependency
  NOTE: Created "…/button_project/main/idf_component.yml"
  NOTE: Successfully added dependency "espressif/button": "^4.2.3" to component "main"
  ```
  build: `NOTE: Dependencies lock doesn't exist, solving dependencies.` · `NOTE: Updating lock file at …/button_project/dependencies.lock` ·
  `NOTE: Processing 3 dependencies:` · `NOTE: [1/3] espressif/button (4.2.3)` · `NOTE: [2/3] espressif/cmake_utilities (1.4.1)` · `NOTE: [3/3] idf (6.1.0)`
- **r1** (registry/ as shown), `logs/r1.log`:
  ```
  I (1524) main_task: Calling app_main()
  I (1524) button: IoT Button Version: 4.2.3
  I (1524) main_task: Returned from app_main()
  I (2914) button: short press: LED 1
  I (3864) button: short press: LED 0
  I (5524) button: long press: blink
  I (6914) button: short press: LED 1
  ```
  Timing against h1 (app_main called at 1513 there, 1524 here, so each run's lines are offset by its
  start): the long press lands at the same point (held for 1 s: 5503 − 1513 = 3990 vs 5524 − 1524 =
  4000); each single click lands ~190 ms later than the helper's short press (2713 − 1513 = 1200,
  release; 2914 − 1524 = 1390): the 180 ms short press time + the debounce. VO: "about a fifth of a second".
- **r2 / r2b** (an edit in managed_components, rebuilt; then reconfigured and rebuilt): both build,
  the edit stays (see the managed_components row above).
- **r3** (toggle and blink left with one argument), `logs/r3-build.log`:
  ```
  …/main/main.c:48:50: error: passing argument 4 of 'iot_button_register_cb' from incompatible pointer type [-Wincompatible-pointer-types]
     48 |                                            NULL, toggle, &led));
        |                                                  ^~~~~~
  …/iot_button.h:107:129: note: expected 'button_cb_t' {aka 'void (*)(void *, void *)'} but argument is of type 'void (*)(void *)'
  ```
  (the same error follows for `blink` on line 50). **Re-run 29 Nov 10:45** with the calls split over
  two lines as on screen; the first r1/r3 runs (10:07/10:09, one-line calls) printed `47:76` and the
  r1 times 1541/2931/3881/5541/6931, and their logs were overwritten, so the video was changed to the
  re-run's lines (same gaps: 1390 ms to the first click, 4000 ms to the long press).

The two monitor panels replay the runs in real time (labelled `real time`: each line appears at its QEMU
time, offset from the run's `Calling app_main()`); the QEMU clock runs slower
than a board's, so a board prints different times.
