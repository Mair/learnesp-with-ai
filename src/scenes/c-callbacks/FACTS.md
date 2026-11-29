# C primer: callbacks — facts

**ESP-IDF reference: tag `v6.0.2`** (raw files from `github.com/espressif/esp-idf` at `v6.0.2`).
**Lab: ESP-IDF v6.1** (local EIM install, `~/.espressif/v6.1/esp-idf`), toolchain
`xtensa-esp-elf` **esp-15.2.0_20251204** (GCC 15.2, `-std=gnu23`, `-Og`, `-Wall -Werror`), Espressif
QEMU **esp_develop_9.2.2_20260417**, machine `esp32`. The v6.1 `esp_system.c` is byte-identical to
v6.0.2's in the part quoted below.

Every log line, address and build error on screen is from `lab/` (variants listed at the top of
`lab/main/main.c`; logs in `lab/logs/`). QEMU has no button: `gpio_get_level(pin)` is replaced in
the lab by a script of presses (times from the FreeRTOS tick count, so a callback that blocks
really misses a press). On screen the line reads `gpio_get_level(pin)` and the run panels say
`presses simulated`. The LED drawn beside the runs follows the log lines (QEMU has no LED).

## C: functions, function pointers, typedef (the language, not ESP-IDF)

| Claim on screen / in the VO | Source |
|---|---|
| A function's name used without `()` is its address ("function designator converts to a pointer to function") | C standard (C23 6.3.3.1 / C11 6.3.2.1 ¶4); the lab passes `toggle` and `blink` this way and it builds (v0) |
| Calling through a function pointer looks like calling a function: `on_press(arg);` | C standard (function call through a pointer, 6.5.3.3); lab v0 runs it |
| `typedef void (*press_cb_t)(void *arg);` = press_cb_t is a pointer to a function that takes one `void *` and returns nothing; `typedef` gives a type a name | C standard (typedef, declarators); lab v0 |
| `void *` = an address with no type attached; C converts it to and from any object pointer type by plain assignment (`led_t *led = arg;`, no cast needed) | C standard 6.3.3.3 (C11 6.3.2.3 ¶1); lab v0, v2 build with no warning under `-Wall -Werror` |
| `(led_t *)arg` (a cast) does the same | C standard (cast operator); shown as a note only |
| A function's instructions are stored in flash with the program: `toggle = 0x400d6048`, `blink = 0x400d6070`, inside the flash-mapped code segment `vaddr=400d0020 size=0dccch … map` | lab v7 (`lab/logs/v7.log`, lines "toggle = …" and "esp_image: segment 3"); ESP32 TRM memory map: 0x400D_0000–0x403F_FFFF = external flash, instruction bus |
| `toggle` is 40 bytes of instructions (0x400d6070 − 0x400d6048 = 0x28) | lab v7 (v7 adds a printf, so its addresses are a little different from v0's: on screen "addresses from a QEMU run") |
| A function pointer is 4 bytes on the ESP32: `sizeof(press_cb_t) = 4` | lab v7 |
| `&led = 0x3ffb4810` (led lives in app_main, on the main task's stack — the same address `&presses` had in the pointers video) | lab v7; c-pointers-structs lab v9 |
| A function that doesn't match the type stops the build: `error: passing argument 2 of 'watch_button' from incompatible pointer type [-Wincompatible-pointer-types]` … `note: expected 'press_cb_t' {aka 'void (*)(void *)'} but argument is of type 'void (*)(led_t *)'` | lab v5 (`lab/logs/v5-build.log`); GCC 15 treats it as an error by default, and ESP-IDF builds with `-Werror` anyway (the compile line in the build log) |
| Brackets call the function there and then and hand over its result: `esp_register_shutdown_handler(say_goodbye())` → `error: invalid use of void expression` | lab v4 (`lab/logs/v4-build.log`); the note under it points into `ESP_ERROR_CHECK`'s definition in `esp_err.h` (left out on screen) |
| No `for` loop on screen: the course has not taught it (Basic GPIO and the logging video use `while (1)` and `held = held + 10`) | course order (gpio-input, logging timelines) |

## The program (the button code and your code)

| Claim | Source |
|---|---|
| `watch_button` sets the pin up with the three Basic GPIO calls, then polls every 10 ms (`vTaskDelay(pdMS_TO_TICKS(10))`, one tick at the default `CONFIG_FREERTOS_HZ = 100`) and adds 10 to `held` per pass | lab main.c; tick: gpio-input FACTS.md |
| `held` reaches 1000 after about one second down → `on_long_press(arg)`, while the button is still down; on release, a press under 1000 → `on_press(arg)` | lab main.c; runs v0/v1: long press 3000–4500 ms → `long press: blink` logged at 5518/5538 (≈ 4000 ms after the scheduler starts + QEMU's boot offset) |
| The first try (LED lines inside watch_button) and the callback version print the same lines for the same presses | v1: `I (2728) button: short press: LED 1` · `I (3678) button: short press: LED 0` · `I (5518) button: long press: blink` · `I (6728) button: short press: LED 1` · `I (11728) button: short press: LED 0`; v0: `I (2748) button: short press: LED 1` · `I (3698) button: short press: LED 0` · `I (5538) button: long press: blink` · `I (6748) button: short press: LED 1` · `I (11748) button: short press: LED 0` (the same lines; the times differ by QEMU's boot) |
| The same watch_button with `count_press` / `reset_count` and `&presses` counts and resets | v2: `I (2713) button: presses: 1` · `I (3663) button: presses: 2` · `I (5503) button: long press: count reset` · `I (6713) button: presses: 1` · `I (11713) button: presses: 2` |
| A callback that blocks for 5 s: the press at 5000–5200 ms is lost (no line between `long press: blink` and the press at 10 s) | v6: `I (2734) button: short press: LED 1` · `I (3684) button: short press: LED 0` · `I (5524) button: long press: blink` · `I (11734) button: short press: LED 1` (v0 has `I (6748) button: short press: LED 1` for that press; v6 has nothing until 11734, and the LED state shows the lost press: LED 1 where v0 says LED 0) |
| The callback runs inside watch_button's loop: while it runs, watch_button doesn't read the pin | lab main.c (a plain function call); v6 |
| Only the timing of the runs is QEMU's: a board prints different times; the gaps between lines are real | SKILL.md QEMU limits |

The on-screen runs show the first four lines of v0/v1/v2 (the fifth press is there for the
blocking trap); the presses are paced to the VO, not to QEMU's clock (the panels don't say
"real time").

## ESP-IDF: esp_register_shutdown_handler (v6.0.2)

| Claim | Source |
|---|---|
| `typedef void (*shutdown_handler_t)(void);` | `components/esp_system/include/esp_system.h` l.46 |
| `esp_err_t esp_register_shutdown_handler(shutdown_handler_t handle);` "a handler that gets invoked before the application is restarted using esp_restart function" | `esp_system.h` l.48–59 |
| Returns `ESP_OK`; `ESP_ERR_INVALID_STATE` if the same handler is already registered; `ESP_ERR_NO_MEM` if no slot is free | `esp_system.h` l.54–57; `components/esp_system/esp_system.c` l.16–27 |
| ESP-IDF keeps **five** slots (`#define SHUTDOWN_HANDLERS_NO 5`) | `esp_system.c` l.12–14 |
| `esp_restart()` calls every registered handler (last registered first), then restarts | `esp_system.c` l.40–56 |
| The handler runs in the task that called `esp_restart`, before the scheduler is stopped (so `ESP_LOGI` in it prints) | `esp_system.c` l.42–53 (handlers, then `vTaskSuspendAll()`); lab v3 prints `goodbye` |
| A crash does **not** run them: the panic handler restarts with `esp_restart_noos()` directly | `components/esp_system/port/panic_handler.c` l.303–313 (`panic_restart()`) |
| `void esp_restart(void)` restarts the chip; "After successful restart, CPU reset reason will be SW_CPU_RESET" | `esp_system.h` l.71–79 |
| The run: `I (1544) button: restarting in 3 s` · `I (4544) button: goodbye` · `ets Jul 29 2019 12:21:46` · `rst:0xc (SW_CPU_RESET),boot:0x12 (SPI_FAST_FLASH_BOOT)`, then the boot and app_main again | lab v3 (`lab/logs/v3.log` l.57–60). QEMU's log clock keeps counting across the restart (the next boot prints 16193): not shown; on screen the panel stops at the reset line, then "… the program starts again" |
| ESP-IDF calls that take a callback often take a `void *` for your data beside it (not named on screen): `gpio_isr_handler_add(gpio_num, gpio_isr_t isr_handler, void *args)` with `typedef void (*gpio_isr_t)(void *arg);`, `esp_timer_cb_t` `(void* arg)` + `esp_timer_create_args_t.arg`, `esp_event_handler_register(…, esp_event_handler_t event_handler, void *event_handler_arg)` | `driver/gpio.h` l.30, l.377; `esp_timer.h` l.55, l.73; `esp_event.h` l.137–140 (all v6.0.2) |
| `esp_register_shutdown_handler` was picked because it needs no interrupts, tasks or timers, and runs in QEMU. `esp_log_set_vprintf` was the other candidate (it needs `va_list` and `vprintf`, too much for this video) | brief; `esp_log.h` |

## Course order (what may be used)

- From Basic GPIO: `gpio_reset_pin`, `gpio_set_direction`, `gpio_set_pull_mode`, `gpio_get_level`,
  `gpio_set_level`, `vTaskDelay(pdMS_TO_TICKS(10))` as the 10 ms poll / debouncer, active low,
  flash = "where your program is stored" (gpio-input c2).
- From logging: `ESP_LOGI(TAG, …)`, `%d`, the TAG line, `esp_err_t`, `ESP_ERROR_CHECK`, `held = held + 10`,
  `led = 1 - led`.
- From pointers and structs: function, argument, address, `&`, pointer, `*`, struct, field,
  `.field =` designated initialisers, `->`, `const`, NULL. `count_press(int *count)` (reused as
  `count_press(void *arg)`).
- Not used: interrupts, FreeRTOS tasks / queues / timers, `for`, globals, `static` variables.
- `gpio_num_t` (ESP-IDF's type for a pin number) appears in the code and is defined in a caption.
