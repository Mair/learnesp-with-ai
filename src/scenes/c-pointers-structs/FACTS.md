# C primer: pointers and structs — facts

**ESP-IDF read: `v6.1`** (local install, `~/.espressif/v6.1/esp-idf`, the newest v6.x on this
machine; `AGENTS.md` allows a newer v6.x), **cross-checked against tag `v6.0.2`** (raw files from
`github.com/espressif/esp-idf` at `v6.0.2`, fetched 29 Nov 2026: `esp_chip_info.h`,
`driver/gpio.h`, `gpio.c`, `hal/gpio_types.h`, `esp_err.h`, `esp_system/panic.c`, the top
`CMakeLists.txt`, `tools/cmake/build.cmake`). Every ESP-IDF line quoted below is the same in both;
line numbers are v6.0.2 unless marked. The lab runs on v6.1 (GCC `esp-15.2.0_20251204`, `-Og`,
`-std=gnu23`, Picolibc) in Espressif's QEMU 9.2.2 (`esp_develop_9.2.2_20260417`), machine `esp32`.

The video teaches C as an ESP-IDF beginner needs it to read and write calls. No driver source,
no registers on screen: the C rules come from the C language (C11/C23 standard wording, quoted
where it matters), the ESP-IDF facts from the headers, every number and message from a run.

## C, the language

| Claim (screen / VO) | Source |
|---|---|
| "The function gets a copy of each argument, never the variable itself" | C11 §6.5.2.2 ¶4: "In preparing for the call to a function, the arguments are evaluated, and each parameter is assigned the value of the corresponding argument." ¶ footnote 94: "A function can change the values of its parameters, but these changes cannot affect the values of the arguments." Lab v1: the log says `presses: 0` after every call |
| "the function gets four new boxes of its own, called count … its boxes are cleared away" when it ends | C11 §6.2.4 ¶6: a parameter has automatic storage duration; "its lifetime extends from entry into the block … until execution of that block ends". **Model, not a measurement**: with `-Og` the compiler may keep `count` in a CPU register; the picture is the language's rule, which is what the learner's code obeys (no address is shown for `count`) |
| memory = a long row of numbered boxes, one byte each; the box's number = its address | C11 §3.6 "byte: addressable unit of data storage"; §6.5.3.2 (the `&` operator yields a pointer to the object). On the ESP32 a byte is 8 bits, so it holds 0…255 (`CHAR_BIT` = 8, `limits.h`) |
| RAM = the workbench, from chips-and-boards | chips-and-boards m2–m3 ("That's the RAM: the chip's working memory. The values your program is working on live there while it runs") |
| "a variable is a name for a few of those boxes"; an int takes four | C11 §6.2.6.1 ¶2 "objects … are composed of contiguous sequences of one or more bytes"; lab v8 `sizeof(int) = 4` |
| `&presses` = the address of presses | C11 §6.5.3.2 ¶3 "The unary & operator yields the address of its operand" |
| a pointer = a variable that holds an address; `int *count` = a pointer to an int | C11 §6.2.5 ¶20 "A pointer type … describes an object whose value provides a reference to an entity of the referenced type"; lab v8 `count = 0x3ffb47d0` equals `&presses = 0x3ffb47d0` |
| `*count` = the box it points at (read and written) | C11 §6.5.3.2 ¶4 "The unary * operator denotes indirection … the result is an lvalue designating the object" |
| an address is four bytes on the ESP32 | lab v8 `sizeof(int *) = 4` (32-bit Xtensa) |
| a struct keeps a group of settings together under one name; each one is a field | C11 §6.2.5 ¶20 "A structure type describes a sequentially allocated nonempty set of member objects … each of which has an optionally specified name". The video says **field** for member (one word, used all video); ESP-IDF's docs also say "field" (`esp_chip_info` "Fill an esp_chip_info_t structure"; `gpio_config_t` "Configuration parameters") |
| filled in by name: `.field = value,` | C11 §6.7.9 ¶7 designators `. identifier` |
| "Any field you leave out is set to zero" | C11 §6.7.9 ¶19 "all subobjects that are not initialized explicitly shall be initialized implicitly the same as objects that have static storage duration" (= zero, ¶10). Lab v8: `io_conf: … pull_down_en=0 intr_type=0` |
| read a field with a dot: `info.cores` | C11 §6.5.2.3 ¶3 |
| `chip->cores`: through a pointer, with an arrow; "follows the pointer to the struct, then takes the field" | C11 §6.5.2.3 ¶4 "A postfix expression followed by the -> operator and an identifier designates a member of a structure … the object to which the first expression points" |
| `const` on a pointer argument: the function only reads what it points at; writing a field stops the build | C11 §6.7.3 ¶6 (modifying a const-qualified object); lab v7 build: `error: assignment of member 'cores' in read-only object` |
| text = characters in a row, one per box, with a zero at the end; "button" takes seven boxes | C11 §6.4.5 ¶6 "a byte or code of value zero is appended to each multibyte character sequence"; lab v8 `sizeof("button") = 7`, `TAG[6] = 0` |
| a char holds one character; `const char *TAG` points at the first one, the b | C11 §6.2.5 ¶3; §6.3.2.1 ¶3 (an array, the string literal, becomes a pointer to its first element) |
| ESP_LOGI follows the pointer and prints characters until the zero | the `%s`-style string convention (C11 §7.21.6.1 `s` "Characters from the array are written up to (but not including) the terminating null character"); ESP_LOGI prints the tag with the line format `… %s: …` (`components/log`, the logging video) |
| `NULL` = zero = points at nothing ("no box yet") | C11 §6.3.2.3 ¶3 "An integer constant expression with the value 0 … is called a null pointer constant … guaranteed to compare unequal to a pointer to any object" |
| a pointer never set: "in a case like this one, the build catches it first" | lab v6 build: `error: 'count' is used uninitialized [-Werror=uninitialized]` — ESP-IDF builds with `-Wall -Werror` (top `CMakeLists.txt` l.225–227 / `build.cmake` l.182 `"-Werror"`; `-Wuninitialized` is in `-Wall`). The compiler only sees simple cases, so the VO says "in a case like this one" |

## ESP-IDF

| Claim (screen / VO) | Source (v6.0.2; same in v6.1) |
|---|---|
| `gpio_config_t` has five fields: `pin_bit_mask`, `mode`, `pull_up_en`, `pull_down_en`, `intr_type` | `components/esp_driver_gpio/include/driver/gpio.h` l.35–44. A sixth, `hys_ctrl_mode`, exists only `#if SOC_GPIO_SUPPORT_PIN_HYS_FILTER`, which the ESP32 doesn't have (the typedef on screen leaves the `#if` out; FACTS note) |
| `esp_err_t gpio_config(const gpio_config_t *pGPIOConfig);` — "Pointer to GPIO configure struct" | `gpio.h` l.51, l.60 |
| `pin_bit_mask`: "set with bit mask, each bit maps to a GPIO" → `1ULL << BUTTON` = pin 18 and no other ("one switch for each pin") | `gpio.h` l.36; lab v8 `mask=0x40000` (= bit 18). `1ULL` is a 64-bit 1, the field is `uint64_t` — not said |
| left out → zero: `pull_down_en` 0 = `GPIO_PULLDOWN_DISABLE`, `intr_type` 0 = `GPIO_INTR_DISABLE` | `components/esp_hal_gpio/include/hal/gpio_types.h` l.123 `GPIO_PULLDOWN_DISABLE = 0x0`, l.92 `GPIO_INTR_DISABLE = 0`; lab v8 |
| leave out `.mode` → 0 = `GPIO_MODE_DISABLE` → the pin's input is off and it reads 0 (like the forgotten `gpio_set_direction` in gpio-input s3) | `gpio_types.h` l.102 `GPIO_MODE_DEF_DISABLE (0)`, l.109 `GPIO_MODE_DISABLE`; `gpio.c` `gpio_config()` l.381–386 (v6.1 l.412–417): no `GPIO_MODE_DEF_INPUT` bit → `gpio_input_disable(io_num)`; gpio-input FACTS: input off → `gpio_get_level` returns 0. **Not run** (QEMU's inputs read 0 anyway) |
| `gpio_config(&io_conf)` "does the job of the three calls" (`gpio_reset_pin`, `gpio_set_direction(…, GPIO_MODE_INPUT)`, `gpio_set_pull_mode(…, GPIO_PULLUP_ONLY)`) | `gpio.c` `gpio_config()` l.350–446 (v6.1 l.351–476): for each pin in the mask: input on/off from `mode`, output off, pull-up/pull-down from the fields, interrupt type set and disabled, function = GPIO (`gpio_hal_func_sel(… PIN_FUNC_GPIO)`); header note l.53 "This function always overwrite all the current IO configurations". `gpio_reset_pin()` l.465–484: interrupt off, pull-up on, pull-down off, input and output off, function = GPIO. Same end state for the button: GPIO function, input on, output off, pull-up on, pull-down off, interrupt off. (A first lab variant tried `gpio_dump_io_configuration` to compare: QEMU doesn't model the IO MUX registers — every field read 0 — so the claim rests on the source.) |
| `gpio_config` returns `esp_err_t` (`ESP_OK`, or `ESP_ERR_INVALID_ARG`), checked with `ESP_ERROR_CHECK` | `gpio.h` l.55–58; the GPIO output video and the logging video (ESP_ERROR_CHECK) |
| io_conf is 24 bytes; an address is 4 | lab v8 `sizeof(gpio_config_t) = 24, sizeof(int *) = 4` |
| "That's how ESP-IDF's setup calls take their settings: a struct, passed by its address" | `gpio_config(const gpio_config_t *)` (above); the same shape in ESP-IDF's other config calls, e.g. `ledc_timer_config(const ledc_timer_config_t *timer_conf)` (`esp_driver_ledc/include/driver/ledc.h`), `uart_param_config(uart_port_t, const uart_config_t *)` (`esp_driver_uart/include/driver/uart.h`). **None of those is named on screen** (not taught yet) |
| `esp_chip_info_t` has four fields: model, features, revision, cores | `components/esp_hw_support/include/esp_chip_info.h` l.49–54 |
| `void esp_chip_info(esp_chip_info_t* out_info);` "Fill an esp_chip_info_t structure … @param[out] out_info structure to be filled" | `esp_chip_info.h` l.56–60 (v6.1: l.57–61) |
| esp_chip_info, from the installing Pi video: "the code Pi wrote asked the chip about itself" | `install-pi/take.json` `mainc`: `esp_chip_info_t info; esp_chip_info(&info);`; install-pi k4 ("esp_chip_info fills in info with the model of the chip, its revision, and its number of cores") |
| QEMU fills in: model 1 (`CHIP_ESP32`), features `0x32` (Wi-Fi, Bluetooth LE, Bluetooth Classic), revision 0, cores 2 | lab v8 `info: model=1 features=0x32 revision=0 cores=2`; `esp_chip_info.h` l.23 `CHIP_ESP32 = 1`, l.40–45 `CHIP_FEATURE_WIFI_BGN BIT(1)`, `BLE BIT(4)`, `BT BIT(5)`. Revision 0 is QEMU's eFuse; a board prints its own (install-pi's S3: v0.1) — said on screen |
| the build error without the `&`: `incompatible type for argument 1 of 'esp_chip_info'` / `note: expected 'esp_chip_info_t *' but argument is of type 'esp_chip_info_t'` | lab v4 build (`logs/v4-build.log`); shown without the file/line prefix (`main/main.c:106:19:`), which depends on the lab's file |
| The panic: `Guru Meditation Error: Core  0 panic'ed (LoadProhibited). Exception was unhandled.`, then `Rebooting...` | lab v5 (`logs/v5.log` l.57, l.67); the format: `components/esp_system/panic.c` l.305 comment "Guru Meditation Error: Core <core> (<exception>). <description>", l.325–327, l.450 `"Rebooting...\r\n"` (the default panic behaviour, print registers and reboot). "Guru Meditation Error" is ESP-IDF's name for this crash; **LoadProhibited** = a read from an address where there is no memory (`EXCVADDR: 0x00000000` in the dump, not explained on screen: "reading a crash" belongs to a later module and is not named) |

## Lab (QEMU)

`lab/main/main.c`, one file, `LAB_VARIANT` 0–9 (listed at its top). Build out of tree:
`idf.py -B /tmp/cpslab/b -DSDKCONFIG=/tmp/cpslab/sdkconfig -DLAB_VARIANT=n build`, `merge-bin` to 4 MB,
`qemu-system-xtensa -nographic -machine esp32 -drive file=flash.bin,if=mtd,format=raw -serial mon:stdio`
for 10 s. Logs in `lab/logs/` (`\r` and blank lines stripped; build logs cut to the compiler's
messages, paths shortened). QEMU has no button: the counting variants play three scripted presses
(1000–1200, 2000–2150, 3000–3300 ms of tick time) in `button_level()`; on screen the line reads
`gpio_get_level(BUTTON)` and the panel says `the presses are simulated`. The log times include
QEMU's slow boot (the scheduler starts at ~1.6 s), so the presses log at ~2.6, 3.6, 4.6 s.

- **v1** (the first try, `count_press(int count)`), `logs/v1.log` l.57–59 — the problem:
  ```
  I (2684) button: presses: 0
  I (3684) button: presses: 0
  I (4684) button: presses: 0
  ```
- **v2** (the fix, `count_press(int *count)` + `count_press(&presses)`), `logs/v2.log` l.57–59 — the pointer scene:
  ```
  I (2610) button: presses: 1
  I (3610) button: presses: 2
  I (4610) button: presses: 3
  ```
- **v9** (v2's program + `printf("&presses = %p, TAG = %p\n", …)` before the loop), `logs/v9.log` l.57:
  `&presses = 0x3ffb4810, TAG = 0x3f4035e0` — the addresses in the memory views (`presses` on the
  main task's stack in RAM; the text of `TAG` in flash, lab v8 `in flash (DROM): 1`). The views
  show the boxes next to `presses` with the following addresses (`0x3ffb4810`, `…11`, …): every box
  has an address one higher than the last (C11 §6.2.6.1). Not said: hex; the caption notes
  `printed in hex: 0x…`.
- **v3** (`gpio_config(&io_conf)` + `esp_chip_info(&info)` + `info.cores`), `logs/v3.log` l.57:
  `I (1573) button: this chip has 2 cores`
- **v0** (the finished program: `log_chip(&info)` with `chip->cores`, and the counter), `logs/v0.log`
  l.56–59: `I (1629) button: this chip has 2 cores`, then `presses: 1`, `2`, `3`
- **v4** (`esp_chip_info(info)`), `logs/v4-build.log`: the error above. The build stops.
- **v5** (`int *count = NULL; count_press(count);`), `logs/v5.log` l.57–67: the panic, the register
  dump (not shown), `Rebooting...`, and the boot starts again (QEMU then loops)
- **v6** (`int *count; count_press(count);`), `logs/v6-build.log`:
  `error: 'count' is used uninitialized [-Werror=uninitialized]` / `note: 'count' was declared here`
- **v7** (`chip->cores = 4;` in `log_chip`), `logs/v7-build.log`:
  `error: assignment of member 'cores' in read-only object`
- **v8** (lab only), `logs/v8.log` l.57–62: `&presses = 0x3ffb47d0, count = 0x3ffb47d0, *count = 0` ·
  `sizeof(int) = 4, sizeof(int *) = 4` · `sizeof(gpio_config_t) = 24, sizeof(esp_chip_info_t) = 12` ·
  `io_conf: mask=0x40000 mode=1 pull_up_en=1 pull_down_en=0 intr_type=0` ·
  `info: model=1 features=0x32 revision=0 cores=2` ·
  `TAG = 0x3f4036ec, in flash (DROM): 1, sizeof("button") = 7, TAG[6] = 0`.
  (A different program from v9, so its addresses differ; the views use v9's.)

The build of v1 printed no warning for the unused parameter change (`-Wno-unused-parameter`).

## What the learner has seen (the video assumes only this)

- Function = a named block of code (first-project; core-skills-intro m6), `app_main`, `printf`.
- Argument, returns, `ESP_OK`, `esp_err_t`, `ESP_ERROR_CHECK`, `#define LED GPIO_NUM_2`, the build
  stopping on an error (gpio); `int` = a whole number, `bool`, `if`, `while (1)`, `==`, `&&`,
  `presses++`, the press counter with `last` (gpio-input count scene); `gpio_reset_pin`,
  `gpio_set_direction`, `gpio_set_pull_mode`, `gpio_get_level` (Basic GPIO); forgetting
  `gpio_set_direction` → reads 0 (gpio-input s3).
- RAM = the workbench, flash = the bookshelf (chips-and-boards).
- `esp_chip_info(&info)` and `esp_efuse_mac_get_default(mac)` in the code Pi wrote, walked through
  in one line each (install-pi k3–k4).
- `ESP_LOGI(TAG, …)`, `static const char *TAG = "button";`, the log line format (the logging
  video, built in parallel; the brief: "the TAG is a name … the pointers video owns `char *`").
- The intro's map card: "a struct keeps a group of settings together, under one name, and a
  pointer tells a call where in memory to find them" (core-skills-intro m5) — this video's a7 and
  s3 use those words.
- Not yet: `&`, `*`, pointers, structs, fields, `.`/`->`, `const`, `char`, strings, NULL, crashes.
