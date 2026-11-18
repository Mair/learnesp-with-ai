# Course trailer: facts

**ESP-IDF tag: `v6.0.2`** (`~/.espressif/v6.0.2/esp-idf`). ESP32 Series Datasheet **v5.3**
(documentation.espressif.com/esp32_datasheet_en.pdf, fetched 18 Nov 2026).

| Claim (screen / VO) | Source |
|---|---|
| This course is **Learn ESP32 with AI**, by Mair Swartz | the author, 18 Nov 2026 |
| Mair Swartz created **Learn ESP32** (learnesp32.com), which "has taught thousands of people to program the ESP32 with ESP-IDF" | the author's own statement, 18 Nov 2026 (not independently checked) |
| "More and more code is written by AI" | general statement of the author's (18 Nov 2026); no figure on screen |
| A reed switch is a small switch that closes when a magnet is near it | how a normally-open reed switch works (two ferromagnetic reeds in a sealed glass tube, pulled together by a magnetic field) |
| An ESP32 is a microcontroller: a tiny computer on one chip | `setup-intro/FACTS.md` (datasheet §1: CPU, memory, GPIOs on one chip) |
| The module drawing: ESP32-WROOM-32E, the switch on module pin 26 (IO4), the LED on pin 24 (IO2) | `gpio/board.tsx` (WROOM-32E datasheet v2.1, Table 3) |
| "Your phone gets a notification": shown only as what you want; the program on screen lights the LED | no claim about how (it would need Wi-Fi, which the program doesn't use) |
| An AI agent writes the program from what you ask in plain words | general definition, as in `setup-intro/FACTS.md`; no product named |
| The agent's program (on screen): `gpio_reset_pin`, `gpio_set_direction` (input / output), `gpio_set_pull_mode(FLAP, GPIO_PULLUP_ONLY)`, `while (1) { gpio_get_level; gpio_set_level; vTaskDelay(pdMS_TO_TICKS(50)); }` | Basic GPIO calls, as taught in `gpio` and `gpio-input` (`gpio-input/FACTS.md`: pull-up, `gpio_get_level`); compiled in `lab/` (below) |
| A reed switch closes when a magnet is near it. Magnet on the flap, switch on the frame: flap shut = switch closed = the pin pulled to GND = 0; flap open = switch open = the pull-up holds the pin at 1, so `gpio_set_level(LED, open)` lights the LED while the flap is open | how a normally-open reed switch works; pull-up behaviour from `gpio-input/FACTS.md` (internal pull-up ≈ 45 kΩ, datasheet Table 5-3) |
| "No sensor that rusts": the switch is sealed and nothing touches soil or water | a reed switch's contacts sit in a sealed glass tube (the reason it replaced the soil probe: the author, 18 Nov 2026) |
| "This program drains it in days" (the chip kept awake, polling) | datasheet v5.3 Table 4-2: Modem-sleep (CPU on, radio off) 20–68 mA. On a 2 × AA pack (≈ 2500 mAh): 2500 / 68 ≈ 37 h to 2500 / 20 ≈ 125 h, i.e. about 1½ to 5 days for the chip alone (a dev board's regulator and LEDs add more). No number on screen |
| "To last for months, the chip has to sleep until the flap opens" | datasheet v5.3 Table 4-2: Deep-sleep (RTC timer + RTC memory) **10 µA**; "the RTC timer or the RTC GPIOs can wake up the chip". ESP-IDF v6.0.2 `components/esp_hw_support/include/esp_sleep.h` l.288 `esp_sleep_enable_ext0_wakeup(gpio_num, level)`: "Only GPIOs with the RTC functionality … ESP32: 0, 2, 4, 12-15, 25-27, 32-39"; l.642 `esp_deep_sleep_start()`. GPIO 4 (the flap pin) is an RTC GPIO (datasheet Table 2-1: RTC_GPIO10); its pull-up in deep sleep is set with `rtc_gpio_pullup_en` (`sleep_modes.rst` l.206). At 10 µA a 2500 mAh pack is no longer the limit (years; the board's own current and the battery's self-discharge decide). "Months" is the safe claim |
| "A whole different program": the chip restarts on every wake (`app_main` runs again), so the code is a sequence (wake → act → sleep), not a `while (1)` loop | ESP-IDF v6.0.2 `examples/system/deep_sleep/main/deep_sleep_example_main.c` (reads the wake-up cause at the top of `app_main`, then sets the wake sources and calls `esp_deep_sleep_start`); `docs/en/api-reference/system/sleep_modes.rst` l.26 (in Deep-sleep "the CPUs, most of the RAM, and all digital peripherals … are powered off"); `docs/en/api-guides/deep-sleep-stub.rst` l.9 (waking needs "SPI booting": the program starts again). On screen only as the cycle `sleep → flap opens → wake → light the LED → sleep`; no sleep API shown |
| ESP-IDF is Espressif's own toolkit for ESP32 programs, in C | ESP-IDF `README.md` l.5; `setup-intro/FACTS.md` |
| Every new word is explained the first time it comes up | `AGENTS.md` "Every term defined" |
| Each module is taught in three parts: theory videos, an AI build, and (when there's something to see) the real board on camera | `AGENTS.md` "Course order" ("Bench camera (optional)") |
| "The plan so far has thirteen modules": 0 Setup · 1 Basic GPIO · 2 Core skills · 3 FreeRTOS essentials · 4 Advanced GPIO · 5 Debugging & memory · 6 Storage · 7 Buses · 8 Advanced FreeRTOS · 9 Wi-Fi & the internet (Connectivity) · 10 Bluetooth LE · 11 Low power · 12 Shipping | `AGENTS.md` "Course order" (set 13 Nov 2026, "it can still change"); the titles as shown in the survey (`survey/js/survey.js`) |
| It starts with your first blinking LED (Basic GPIO, after Setup) and runs to Wi-Fi, Bluetooth and battery power (modules 9–11) | the same list |
| The clips (PWM sawtooth, queue, blinking LED) are from the course's rendered videos | `survey/assets/clips/*.mp4`, cut from `out/**/*.mp4` (`survey/README.md`) |

## Lab

`lab/main/main.c` is the agent's program exactly as shown; it builds with ESP-IDF v6.0.2 for
the `esp32` target (`idf.py -B /tmp/trailerlab build`). Nothing from it is printed on screen.

Not claimed (on purpose): any current figure on screen, which battery, how long exactly, which
AI agent, and any promise of what later modules contain (`AGENTS.md` "The course is organic").
