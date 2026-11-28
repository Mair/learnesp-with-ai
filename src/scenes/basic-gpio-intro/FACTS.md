# Basic GPIO intro: facts

**ESP-IDF tag: `v6.0.2`** (`~/.espressif/v6.0.2/esp-idf`; on the MacBook used for the v2 review
pass only v6.1 is installed, so no new ESP-IDF fact was added in v2: every ESP-IDF claim below is
carried over from the module's own videos, which source them against v6.0.2). Most facts come
from those videos' `FACTS.md`; the source column says where.

| Claim (screen / VO) | Source |
|---|---|
| A GPIO pin can be an output (code sets it high or low) or an input (code reads high or low) | `gpio/FACTS.md` (`gpio_set_direction`, `GPIO_MODE_OUTPUT` / `GPIO_MODE_INPUT`); `gpio-input/FACTS.md` |
| "A pin is a metal leg of the chip, and you wire your parts to it" (v2, g1) | plain-words definition, the same as the GPIO output video's p2 (`gpio/FACTS.md`: "a pin is a metal leg of the chip …", datasheet §2 pin description) |
| "Most of the pins are GPIO pins": on the drawn WROOM module, the IO pins lit by the sweep are most of its pins (the rest are GND, 3V3, EN, NC) | `gpio/board.tsx` `WROOM_IO_PINS`; `gpio/FACTS.md` "Pins" (WROOM-32E datasheet Table 3) |
| Output high = 3.3 V, low = 0 V; "two levels, nothing in between" | `gpio/FACTS.md` (VDD3P3 = 3.3 V; `gpio_set_level` 0/1) |
| "In your code, high is a one, and low is a zero" (v2, g3d) | `gpio_set_level(gpio_num, level)`: level 0 = low, 1 = high (`gpio/FACTS.md`); `gpio_get_level` returns 0 or 1 (`gpio-input/FACTS.md`) |
| "Volts measure how hard the pin pushes" (v2, g3c) | plain-words definition, the same as the GPIO output video's c2 ("Volts measure how hard the pin pushes") |
| Input: above ~2.475 V reads 1, below ~0.825 V reads 0 (VIH = 0.75 × VDD, VIL = 0.25 × VDD). **Not on screen**: the intro just says "reads the level" | `gpio-input/FACTS.md` (datasheet v5.3 Table 5-3) |
| "Pressing the button pulls the pin low, so your code reads a zero. When you let go, it reads a one" (v2, g4b): the module's button goes from GPIO 18 to GND, with the pin's built-in pull-up | `gpio-input/FACTS.md` "Floating and the pull-up": pressed → pin tied to GND → 0 V; released → ≈ 3.3 V → reads 1 (`GPIO_PULLUP_ONLY`, active low). The pull-up itself is the GPIO input video's subject, not said here |
| "GPIO" = general-purpose input/output | ESP32 TRM v5.x ch. 6 title "IO_MUX and GPIO Matrix (GPIO, IO_MUX)"; `driver/gpio.h` |
| Not every pin can be an output: GPIO 34–39 are input only | `soc_caps.h` (v6.0.2) l.187 `SOC_GPIO_VALID_OUTPUT_GPIO_MASK` excludes BIT34…BIT39; `gpio/FACTS.md`. **Not on screen** (the `gpio` video covers it) |
| LED on GPIO 2, button on GPIO 18 | `gpio/STORYBOARD.md`, `gpio-input/STORYBOARD.md` (`#define LED GPIO_NUM_2`, `#define BUTTON GPIO_NUM_18`) |
| "An LED, which is a small electric light" (v2, w3) | LED = light-emitting diode, a part that gives light when current flows through it (plain-words definition) |
| "A push button connects two wires while you hold it down" (v2, w2) | a momentary push switch (tactile switch): closed while pressed, open when released; `gpio-input/FACTS.md` (the button pulls the pin to GND only while pressed) |
| The LED needs a resistor: 220 Ω → (3.3 − 2.0) / 220 ≈ 5.9 mA; "holds back the electricity, so the LED is not damaged" (v2, n2) | `gpio/FACTS.md` (220 Ω ≈ 5.9 mA, Ohm's law; "without a resistor nothing limits the current except the pin's driver … pin and LED stressed") |
| "Ohms measure how much a resistor holds back" (v2, n2b) | the ohm is the unit of resistance (SI); plain-words definition |
| 220 Ω colour code: red · red · brown · gold | `gpio/FACTS.md` (IEC 60062 resistor colour code) |
| "A breadboard is a board full of little holes … the holes connect them underneath"; on screen "each column of holes is connected underneath" (v2, n1b) | a solderless breadboard: each group of five holes in a column shares one metal clip underneath (the drawing shows one block of five rows, as on any half-size breadboard); general hardware knowledge, no ESP-IDF source |
| The letterbox from the course's first video: a letter pushes the flap open, the light comes on; the flap has a switch (v2, w1–w2) | `setup-intro/STORYBOARD.md` w2–w3 ("a letterbox that switches on a light … when a letter comes in"; "a tiny computer that notices when the flap opens, and switches on the light"; the cut-away labels the switch on the flap) |
| A module is a group of videos on one topic; this module is taught in three parts: theory videos, a build (an AI agent writes a demo app that uses the theory), the real board on camera (v2, m1–m6) | `AGENTS.md` "Course order" (module 1: `basic-gpio-intro`, `gpio`, `gpio-input`; "Each module is taught in three parts: Theory … Build … Bench camera"); `setup-intro/STORYBOARD.md` h1 ("a module is a group of videos on one topic") |
| `gpio` video: make a pin an output and blink the LED (`gpio_reset_pin`, `gpio_set_direction`, `gpio_set_level`, `vTaskDelay`) | `gpio/STORYBOARD.md` program |
| `gpio-input` video: reads the button again and again (polling), the LED follows the button, then counts the presses and prints them with `printf` (`presses: 1`) | `gpio-input/STORYBOARD.md` v4 (Demo d2b "polling"; Count e2 `printf("presses: %d\n", presses);`) |
| ESP-IDF in VS Code was installed in the Setup module | `install-esp-idf` video (`out/0-setup/1-install-esp-idf.mp4`, `COURSE-STATUS.md`) |
| Build / flash / monitor with the VS Code buttons: build turns your code into a program the chip can run (wrench), flash copies it onto the board (lightning), monitor shows what the board prints (screen) | `first-project/STORYBOARD.md` (steps 4–5: wrench = Build Project, lightning = Flash Device, monitor icon; definitions of build, flash, monitor) |
| Espressif's ESP32-DevKitC has no user LED (only a 5 V power LED), so the course uses an external LED | `gpio/FACTS.md` (DevKitC user guide) |

## Cut in v2 (kept for reference)

| Claim | Source | Why cut |
|---|---|---|
| Build / flash / monitor as `idf.py build`, `idf.py -p PORT flash monitor` | ESP-IDF Get Started guide (docs.espressif.com, v6.0, "Build the Project", "Flash onto the Device", "Monitor the Output") | the course does these with the VS Code buttons (Your first project); `idf.py` and `-p PORT` were never explained |
| "ESP-IDF version six" | `AGENTS.md` (v6.0 or later) | the viewer installed it in Setup; the version doesn't change what they do here |
| The map cards' calls: `gpio_set_direction`, `gpio_set_level` (gpio); `gpio_set_pull_mode`, `gpio_get_level` (gpio-input) | `gpio/STORYBOARD.md`, `gpio-input/STORYBOARD.md` | function names nobody has explained yet; the newest intro (setup-intro) has none on its cards |
| `gpio-input` logs the count with `ESP_LOGI` (`I button: presses: 3`) | old `gpio-input/STORYBOARD.md` | the GPIO input video now uses `printf`; logging comes in Core skills |
