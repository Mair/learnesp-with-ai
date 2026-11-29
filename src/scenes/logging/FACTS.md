# Logging and esp_err_t: facts

**ESP-IDF read: `v6.1`** (local install, `~/.espressif/v6.1/esp-idf`, the newest v6.x on this
machine; `AGENTS.md` allows a newer v6.x), **cross-checked against tag `v6.0.2`** (raw files from
`github.com/espressif/esp-idf` at `v6.0.2`, fetched 29 Nov 2026). Every ESP-IDF line quoted below is
the same in both unless a note says otherwise (`esp_log.h` differs only in Log V2 internals,
`esp_err.c` only in line numbers). IDF Monitor: `esp-idf-monitor 1.9.0` (the v6.1 Python
environment). The lab runs on v6.1 in Espressif's QEMU 9.2.2 (`esp_develop_9.2.2_20260417`),
machine `esp32`. Line numbers are v6.1 (v6.0.2 in brackets where they differ).

"Teach driving, not the engine": the screen shows what to type, what comes out and what to do
about it. The source below keeps every claim true and stays off screen.

## Logging

| Claim (screen / VO) | Source |
|---|---|
| `ESP_LOGE/W/I/D/V(tag, format, …)`: one call per level | `components/log/include/esp_log.h` l.77–81 (Log V1, the default): `ESP_LOGE` → `ESP_LOG_ERROR`, `ESP_LOGW` → `ESP_LOG_WARN`, `ESP_LOGI` → `ESP_LOG_INFO`, `ESP_LOGD` → `ESP_LOG_DEBUG`, `ESP_LOGV` → `ESP_LOG_VERBOSE` |
| `#include "esp_log.h"` brings in the logging calls | `docs/en/api-reference/system/log.rst` (v6.0.2) l.117–123: "In each C file that uses the logging functionality, define the TAG variable … `#include "esp_log.h"` / `static const char* TAG = "MyModule";`" |
| The tag: one name per file, `static const char *TAG = "button";` | log.rst l.117–123 (above). On screen the `*` is not explained ("copy that line exactly as it is"; the pointers video owns `char *`) |
| ESP-IDF's own parts have their own tags (`main_task`, `gpio`, `boot`) | the lab logs: `I (1604) main_task: Calling app_main()` (v0.log l.56), `E (1591) gpio: io_num=34 can only be input` (v2.log l.57; `esp_driver_gpio/src/gpio.c` `ESP_LOGE(GPIO_TAG, "io_num=%d can only be input", …)`), the `boot:` lines at the top of every log |
| The text works like printf's: `%d` = the next value as a whole number, `%s` = a value that is itself text | the format string is printf's (`esp_log()` hands it to `vprintf`: `components/log/src/os/log_write.c` l.17 `vprintf_like_t esp_log_vprint_func = &vprintf;`); log.rst l.125 example `ESP_LOGI(TAG, "Baud rate error %.1f%%. Requested: %d baud …")`. C: `%d` prints an `int`, `%s` a string |
| No `\n` at the end: ESP_LOGI ends the line for you | `components/log/include/esp_log_format.h` l.15: `#define LOG_FORMAT(letter, format) LOG_COLOR_ ## letter #letter " (%" PRIu32 ") %s: " format LOG_RESET_COLOR "\n"` |
| A line reads: level letter · `(time)` · tag `:` · your message | `LOG_FORMAT` above; `components/log/Kconfig` l.3–13 `LOG_VERSION` help "Output: I (56) boot: chip revision: v3.0"; the lab logs |
| The time is milliseconds since the board started | `components/log/include/esp_log_timestamp.h` l.26–38: `esp_log_timestamp()` "@return timestamp, in milliseconds" (CPU cycles at start-up, then the FreeRTOS tick count); `Kconfig.format` `LOG_TIMESTAMP_SOURCE` default `LOG_TIMESTAMP_SOURCE_RTOS` "Milliseconds Since Boot". **QEMU's clock is not a board's**: a board prints different numbers (the gaps between lines are real) |
| In the monitor: info green, warning yellow, error red; printf lines (and D/V) plain | `esp_idf_monitor/base/output_helpers.py` l.20 `AUTO_COLOR_REGEX = re.compile(rb'^(I\|W\|E) \([\d:\. -]+\)')`; `serial_handler.py` l.178–183: `I` → `ANSI_GREEN_B`, `W` → `ANSI_YELLOW_B`, `E` → `ANSI_RED_B`; lines that don't start with `I (`, `W (` or `E (` are printed as they are. ESP-IDF itself leaves colour off by default: `Kconfig.format` l.3–12 `config LOG_COLORS … default n` "colors are added in IDF Monitor" |
| Five levels: E = something failed and that part can't carry on · W = unexpected, but the program coped · I = the normal events · D = detail for hunting down a problem · V = every last detail | `components/log/include/esp_log_level.h` l.21–26: `ESP_LOG_ERROR` "Critical errors, software module can not recover on its own", `ESP_LOG_WARN` "Error conditions from which recovery measures have been taken", `ESP_LOG_INFO` "Information messages which describe normal flow of events", `ESP_LOG_DEBUG` "Extra information which is not necessary for normal use (values, pointers, sizes, etc).", `ESP_LOG_VERBOSE` "Bigger chunks of debugging information, or frequent messages which can potentially flood the output."; log.rst l.51–58 |
| The default level is Info: E, W, I print; D and V don't | `components/log/Kconfig.level` l.3–5 `choice LOG_DEFAULT_LEVEL … default LOG_DEFAULT_LEVEL_INFO`; the lab: v10 (five calls, three lines) |
| `esp_log_level_set(tag, level)` changes a tag's level while the program runs; `level` = the most detailed level that still prints | `esp_log_level.h` l.148–168: "Set log level for given tag … @param level Selects log level to enable. Only logs at this and lower verbosity levels will be shown."; `Kconfig.level_settings` l.18–20 `LOG_DYNAMIC_LEVEL_CONTROL … default y`; the lab: v11 |
| `"*"` in place of the tag sets every tag at once | `esp_log_level.h` l.162–163: "Value "*" resets log level for all tags to the given value."; log.rst l.100–104 `esp_log_level_set("*", ESP_LOG_ERROR);`. **No lab run** (the view shows the line, no output) |
| It can't go above what was built in: set to Verbose, still three lines | `esp_log_level.h` l.153–154: "this function can not raise log level above the level set using CONFIG_LOG_MAXIMUM_LEVEL setting in menuconfig"; l.51–57 `LOG_LOCAL_LEVEL` = `CONFIG_LOG_MAXIMUM_LEVEL`, l.73 `ESP_LOG_ENABLED(configs) (LOG_LOCAL_LEVEL >= …)` (a D/V call above it is compiled out); `Kconfig.level` l.7–15 help "this setting limits which log statements are compiled into the program … changing log level to "Debug" at runtime will not be possible"; `LOG_MAXIMUM_LEVEL` default `LOG_MAXIMUM_EQUALS_DEFAULT` (l.40–42); the lab: v12 |
| "unless you raise a setting in menuconfig" (one line, no promise) | `Kconfig.level` l.40–60 `choice LOG_MAXIMUM_LEVEL` "Maximum log verbosity … sets the highest log verbosity that it's possible to select at runtime by calling esp_log_level_set()" (and `LOG_DEFAULT_LEVEL` itself). menuconfig = "the menu of project settings" (core-skills-intro m8). Not on screen beyond the word |
| The cable to the monitor carries about 11 000 characters a second | `components/esp_stdio/Kconfig` l.150–155 `ESP_CONSOLE_UART_BAUDRATE … default 115200`; a UART character is 10 bits (start, 8 data, stop: the console's 8N1) → 115 200 ÷ 10 = 11 520 characters/s |
| "a program that logs too much drowns its own messages" (and waits for the cable) | logging goes `vprintf` → stdout → the UART VFS, which waits while the transmit buffer is full: `components/esp_driver_uart/src/uart_vfs.c` l.186–196 (v6.0.2 l.185–195) `uart_tx_char`: `while (uart_ll_get_txfifo_len(uart) < 2) { ; }`. **Not said for the flood example**: 100 lines × 30 characters = 3 000 characters/s fits in the cable, so that loop doesn't wait; the VO says only "drowns its own messages" and "scrolls away" |

## esp_err_t and ESP_ERROR_CHECK

| Claim (screen / VO) | Source |
|---|---|
| "Most ESP-IDF calls hand back a result": its type is `esp_err_t`, a whole number | `components/esp_common/include/esp_err.h` l.19 `typedef int esp_err_t;`. Not every call: `gpio_get_level` returns `int` (the level), `esp_log_level_set` returns `void` |
| `ESP_OK` = 0 = nothing went wrong | `esp_err.h` l.22 `#define ESP_OK 0 /*!< esp_err_t value indicating success (no error) */` |
| The named codes on screen: `ESP_FAIL` −1 · `ESP_ERR_NO_MEM` 0x101 · `ESP_ERR_INVALID_ARG` 0x102 = 258 · `ESP_ERR_TIMEOUT` 0x107 | `esp_err.h` l.23 (`ESP_FAIL -1` "Generic esp_err_t code indicating failure"), l.25 ("Out of memory"), l.26 ("Invalid argument"), l.31 ("Operation timed out"). 0x102 = 258 |
| `gpio_set_direction` on GPIO 34 hands back `ESP_ERR_INVALID_ARG` (from the GPIO output video) | `gpio/FACTS.md`; the lab v2/v3 (below) |
| `esp_err_to_name(err)` turns the code into its name, as text | `esp_err.h` l.58 `const char *esp_err_to_name(esp_err_t code);` "Returns string for esp_err_t error codes"; the lab v2. An unknown code comes back as `ERROR` (`components/esp_common/src/esp_err_to_name.c` (v6.0.2) l.874–878 `esp_unknown_msg = "ERROR"` with the lookup on): seen in v9 |
| `return` leaves app_main early (the program stops setting up the LED) | C; the lab v2: `I (1591) main_task: Returned from app_main()` right after the E line |
| `ESP_ERROR_CHECK(call)`: if the result isn't `ESP_OK`, it prints the code and name, the file and line, the call, then stops the program | `esp_err.h` l.115–121 (the default branch) `if (unlikely(err_rc_ != ESP_OK)) { _esp_error_check_failed(err_rc_, __FILE__, __LINE__, __ASSERT_FUNC, #x); }`; `components/esp_system/esp_err.c` l.35–39 (v6.0.2 l.46–50): prints "ESP_ERROR_CHECK" then `abort();`; `docs/en/api-guides/error-handling.rst` (v6.0.2) l.53–61 "prints a detailed error message and calls abort() … Use ESP_ERROR_CHECK in situations where an error is considered fatal" |
| … and the chip restarts | the default panic behaviour `CONFIG_ESP_SYSTEM_PANIC_PRINT_REBOOT=y` (the lab's sdkconfig); the lab v4: `Rebooting...`, then `rst:0xc (SW_CPU_RESET)` and a new boot |
| Don't wrap `gpio_get_level`: it returns the level; released = 1, which ESP_ERROR_CHECK takes for an error | `driver/gpio.h` `int gpio_get_level(gpio_num_t gpio_num);` (gpio-input `FACTS.md`, g2); 1 ≠ `ESP_OK` → the lab v9 (button simulated as released) |
| `ESP_ERROR_CHECK_WITHOUT_ABORT` exists (prints the same, carries on) | `esp_err.h` l.124–143; error-handling.rst l.63–70. **Not used in the video** (the `if` + `ESP_LOGE` pattern covers "a failure your program can live with") |

## The three mistakes

| Claim (screen / VO) | Source |
|---|---|
| A `%s` given a whole number: "the build gives no warning" | ESP-IDF builds with `-Wall -Werror` (`tools/cmake/build.cmake` l.181–182), and `-Wall` checks printf formats, **but** `ESP_LOGx` (Log V1, the default) calls `void esp_log(esp_log_config_t config, const char* tag, const char* format, ...);` (`esp_log.h` l.38), declared **without** `__attribute__((format(printf…)))` (only `esp_log_write`, `esp_log_write.h` l.51, has it). The lab v7 build log has no warning for main.c (`/tmp/logginglab/build-v7.log`, kept in the report) |
| "at the first press, the board crashes, and restarts" | the lab v7: `Guru Meditation Error: Core  0 panic'ed (LoadProhibited)` at the first press line, `EXCVADDR: 0x000000c8` (= 200, the value of `held`, read as an address), `Rebooting...`, and the same again after every restart |
| An info line on every pass: a hundred lines a second; the press line scrolls away | the loop waits one tick per pass (`vTaskDelay(pdMS_TO_TICKS(10))`, 10 ms = 1 tick at `CONFIG_FREERTOS_HZ` 100, `gpio/FACTS.md`); the lab v8: `held:` lines 10 ms apart (`I (1601)`, `I (1611)`, …), 1 329 in the run, the `press of 200 ms` line between `held: 200 ms` and `held: 0 ms` |
| ESP_ERROR_CHECK around a call that fails: restart, the same line, fails again; never gets past it | the lab v4: 20 `Rebooting...` in 14 s, each boot failing at the same line |

## What the learner has seen (this video assumes only this)

- `printf("Hello world!\n")` and `\n` ends the line (first-project); `printf("presses: %d\n", presses)`
  (gpio-input's count, no `%d` explanation: re-defined here, p2b); the monitor (first-project).
- `ESP_OK`, `ESP_ERR_INVALID_ARG` on GPIO 34, `ESP_ERROR_CHECK` "a wrapper … prints where the problem is
  and stops the program" (gpio s4/s5); `gpio_get_level` returns a plain int, don't wrap it (gpio-input g2).
- The intro's definitions: logging, level, tag, esp_err_t, error code with a name, menuconfig ("you
  change your project settings in a menu"), setting.
- Basic GPIO's calls, `vTaskDelay(pdMS_TO_TICKS(10))` (one tick), `while (1)`, `if`, `==`.
- New here: `%d`/`%s` as placeholders, string, `#include "esp_log.h"`, the tag line, ESP_LOGx, the
  line's parts, the five levels, `esp_log_level_set`, `esp_err_t err = …`, `!=`, `return`,
  `esp_err_to_name`, `ESP_ERROR_CHECK`'s output. `held = held + 10`, `led = 1 - led` are plain arithmetic.

## Lab (QEMU)

`lab/` (`main/main.c`): the Basic GPIO button-and-LED program with logging. `app_main` (variant 0) is
the program on screen (`timeline.ts` `PROGRAM_TOP` + `PROGRAM_LOOP`). QEMU has no button, so a
`#define gpio_get_level(pin) sim_level(pin)` plays a script of presses (200 ms, 150 ms, 20 ms,
400 ms; each call = one 10 ms pass), labelled on screen `· the presses are simulated`. Build: v6.1
defaults (`-Og`, Picolibc, Log V1, default level Info, `CONFIG_ESP_SYSTEM_PANIC_PRINT_REBOOT`), out
of tree in `/tmp/logginglab/build` (one build dir, `-DLAB_VARIANT=n` per variant, sdkconfig
`/tmp/logginglab/sdkconfig.lab`), `merge-bin` to 4 MB, `qemu-system-xtensa -machine esp32` for 14 s.
Logs in `lab/logs/` (`\r` and blank lines stripped). Run on an otherwise idle machine (under the
shared lock).

- **v0** the program (`logs/v0.log` l.56–61): the problem/answer monitor, `LOG_RUN`
  ```
  I (1604) main_task: Calling app_main()
  I (1604) button: ready: LED on GPIO 2, button on GPIO 18
  I (2804) button: press of 200 ms: LED 1
  I (3754) button: press of 150 ms: LED 0
  W (4224) button: press of 20 ms is too short, ignored
  I (5004) button: press of 400 ms: LED 1
  ```
- **v1** printf instead (`logs/v1.log` l.56–61), `LOG_PRINTF`: `I (1607) main_task: Calling app_main()`,
  then `ready: LED on GPIO 2, button on GPIO 18`, `press of 200 ms: LED 1`, `press of 150 ms: LED 0`,
  `press of 20 ms is too short, ignored`, `press of 400 ms: LED 1` (no letter, time or tag).
- **v2** LED on GPIO 34, `if` + `esp_err_to_name` (`logs/v2.log` l.57–58), `LOG_ERR_NAME`:
  `E (1591) gpio: io_num=34 can only be input` / `E (1591) button: LED setup failed: ESP_ERR_INVALID_ARG`,
  then `I (1591) main_task: Returned from app_main()`.
- **v3** the same with `%d` (`logs/v3.log` l.57–58), `LOG_ERR_NUM`: `E (1587) button: LED setup failed: 258`.
- **v4** `ESP_ERROR_CHECK(gpio_set_direction(LED, …))` on GPIO 34 (`logs/v4.log` l.57–65), `LOG_CHECK`:
  ```
  E (1605) gpio: io_num=34 can only be input
  ESP_ERROR_CHECK failed: esp_err_t 0x102 (ESP_ERR_INVALID_ARG) at 0x400d6077
  file: "./main/main.c" line 95
  func: app_main
  expression: gpio_set_direction(LED, GPIO_MODE_OUTPUT)
  abort() was called at PC 0x40085c67 on core 0
  Backtrace: 0x40085d0d:0x3ffb4730 0x40085cd5:0x3ffb4750 … (shortened on screen)
  Rebooting...
  ```
  then 19 more boots, each `Calling app_main()` (`I (7440)`, `I (3349)`, `I (13116)`, … QEMU's clock)
  and the same failure (`LOG_LOOP`). `line 95` is the lab file's line (the on-screen program has no
  line numbers).
- **v7** `"%s"` given `held` (`logs/v7.log` l.57–68), `LOG_CRASH`: `I (1600) button: ready: …`, then
  `Guru Meditation Error: Core  0 panic'ed (LoadProhibited). Exception was unhandled.`, the register
  dump (first line shown, shortened), `Rebooting...`, and again after every restart. Build: no warning.
- **v8** an info line on every pass (`logs/v8.log` l.170–185), `LOG_FLOOD`: `I (2731) button: held: 120 ms`
  … `I (2811) button: held: 200 ms`, `I (2811) button: press of 200 ms: LED 1`, `I (2821) button: held: 0 ms` …
- **v9** `ESP_ERROR_CHECK(gpio_get_level(BUTTON))`, released (`logs/v9.log` l.57–60), `LOG_INT`:
  `ESP_ERROR_CHECK failed: esp_err_t 0x1 (ERROR) at 0x400d6092`, `file: "./main/main.c" line 103`,
  `func: app_main`, `expression: gpio_get_level(BUTTON)`, … `Rebooting...` (the released level is
  simulated: QEMU's inputs read 0).
- **v10** the five calls (`logs/v10.log` l.57–59), `LOG_LEVELS`: `E (1544) button: LED setup failed`,
  `W (1544) button: press of 20 ms is too short, ignored`, `I (1544) button: press of 200 ms: LED 1`
  (no D, no V line).
- **v11** after `esp_log_level_set("button", ESP_LOG_WARN)` (`logs/v11.log` l.57–58), `LOG_WARN`: the E
  and W lines only.
- **v12** after `esp_log_level_set("button", ESP_LOG_VERBOSE)` (`logs/v12.log` l.57–59), `LOG_VERBOSE`:
  E, W, I, still no D or V.

The monitor panels are paced to the VO (they say nothing about time); the lines are verbatim.
