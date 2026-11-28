> **v4 (review pass, 28 Nov 2026):** reviewed against the current rules (`AGENTS.md`, the
> explainer-video skill: define every word with a picture, teach driving not the engine, sound
> like a teacher, show it moving, no promises about the course, code syntax-coloured, ESP-IDF
> v6.0.2, numbered render, the author's cloned voice). Findings and fixes below; the per-scene
> tables further down are the v4 script as built. Scenes kept (no scene cut or added); five short
> lines added (p1b, p1c, a0, u3b, d2b) plus the "Next up" line (x2). Edge-tts plan: 481.3 s
> (8:01), up from 385.7 s; the Linux run re-plans in `chatterbox:mair`.

### v4 findings

| Scene | Line | What fails | Rule | Fix |
|---|---|---|---|---|
| Problem | p1–p2 | "input" and "read" are used before they are defined; the want went straight to the first try | Define every word, with a picture | p1b (callback: the GPIO output video's pin *drives*) + p1c ("the pin listens … called an input"), each with its own panel: the output pin driving an LED beside the input pin with a "your code reads" box |
| Problem | p2 | "so the program reads zero" (program vs your code, two words for one idea) | One word per idea | "so your code reads zero"; on-screen "your code reads" box on every pin diagram |
| Problem | p3 | the ✓ of the first try disappeared when the ✗ came in | The problem: ✓ / ✗ score on screen | the scope header keeps "pressed → 0 ✓ · released → floating ✗" together |
| Problem | p1 | the button on screen did nothing while "presses" was said | Show it moving | a finger presses the button on "presses" (+ clack in the audio) |
| Answer | a1 | no real-world example before the pull-up; "a gentle default" undefined; "weak" unexplained | A new concept gets a real-world example with a graphic, before the code | new a0: a lever held up by a weak spring, animated (push down, let go, springs back); on a1 the lever moves left, the pin diagram comes in beside it, mapping "spring = the pull-up · hand = the button" stays on screen; a1 defines *weak* ("lets only a trickle of current through") |
| Answer | a2–a3 | "takes over" vs "wins"; "pull-up" named without saying why | Plain words; name after the picture | "the button wins"; "called a pull-up, because it pulls the pin up to high" |
| Circuit | c2 | "strapping pin" and "the flash" undefined | Define every word | "one the chip reads at reset to decide how to start up"; "the flash chip, where your program is stored"; legends match |
| Circuit | c3 | "datasheet" undefined in this video | Define every word | "The chip's datasheet, its official spec sheet, …" |
| Circuit | c1–c2 view | labels "pin 30 · GPIO 18" / "pin 38 · GND" use *pin* for the module pad number (a second meaning); "internal" vs "built-in" | One word per idea | labels "GPIO 18" / "GND"; caption drops "(module pin 30)"; "built-in pull-up" everywhere; the pull-up call-out box widened (its text crossed the border) |
| Reset | r2 view | the driver source (`gpio.c`) beside the state card; "input enable" (FUN_IE) on the pin diagram | Teach driving, not the engine | source panel removed; the state card says it in plain words; the switch is labelled "input: on / off" |
| Reset | r2 | "output" / "input" sides of a pin not explained | Define every word | "its output, the driving side, off … the input, the listening side, is switched off too" |
| Direction | s2 | "input buffer", "output driver", mode bits `0b001`, header quote, `driver/gpio.h` / `gpio.c` labels | Teach driving, not the engine | "switches the pin's input on, and leaves its output off. The pin listens to its wire, and never drives it"; bits and file names removed; chips "input (listening) on · output (driving) off" (the column overflowed the panel: layout fixed) |
| Direction | s1 | "mode" undefined | Define every word | "the mode, which is what the pin does" (card sub too) |
| Direction | s4 | "the GPIO video" (the course now has a GPIO output video and this one) | Name the video | "the GPIO output video … those pins can listen, but they can't drive" |
| Pull | u1 | "default level" undefined | Define every word | "the level it rests at when nothing else is driving it" |
| Pull | u3 | kΩ and µA undefined; "tiny" with nothing to compare | Define every word; a number that matters gets a picture | "forty-five thousand ohms"; new u3b: "A microamp is a millionth of an amp … about eighty times less than the LED took", bars LED 5.9 mA vs 73 µA |
| Pull | u2 / card | "internal resistor"; card "pull-up in · pull-down out" vs VO "connects / disconnects" | One word per idea | "built-in resistor"; card "pull-up connected · pull-down not" |
| Pull | u4 view | `gpio.c` label | Teach driving | removed |
| Pull | u5 | "logs an error" ("log" as a verb, not defined here) | Plain words | "prints an error in the log" |
| Read | g2 | `esp_err_t` named as a type; `abort()` on screen | Plain words; teach driving | "a plain int, a whole number, not a result code like ESP_OK"; "the program stops" |
| Read | g4 | "active low" used in the old storyboard but never said | Define every word | "This is called active low: zero means pressed." (k2 contrasts "active high" in the same terms) |
| Demo | d2 | "the CPU is free" (CPU undefined, "blocked" on screen) | Plain words | "your program sleeps, which leaves the processor free"; on screen "asleep ~10 ms · processor free" |
| Demo | d2b | "polling" used in the payoff but never defined | Define every word | new d2b "Reading a pin again and again like this is called polling." + pill on its word |
| Demo | d3 | "Jack Ganssle found …" (a name the viewer doesn't know; misheard "Gantzel" by the TTS) and the quote overstated as a study | Plain words; claim only what FACTS supports | "In one engineer's test, a delay of fifty milliseconds already felt instant." (Ganssle named in the caption) |
| Count | e2 | `ESP_LOGI(TAG, …)` on screen: logging is taught later (Core skills); the log line `I (5085) button: presses: 1` | Course order: use only what's been taught | `printf("presses: %d\n", presses);` (printf: first-project); panel shows `presses: 1`, labelled "illustration · printf output (lab re-run pending)"; e2 adds "and print the count"; lab variant 2 switched to printf |
| Count | e2–e3 | "edge" (jargon) | Plain words | "drops from one to zero" / "zoom in on that drop" |
| Count | e2 view | the trace drop, the count and the printed line did not move together; no button | Show it moving | the trace is drawn as time passes and drops on "drops"; the finger presses the button on the drop; the code line lights with it; the printed line appears on "print" |
| Count | e4 | "Jack Ganssle's tests, most switches bounced …" (name; "most" where the source gives an average; screen says "average") | Plain words; match FACTS | "The same engineer timed real switches. On average, they bounced for about one and a half milliseconds, and the worst one for six." |
| Count | e6 | "debouncer" named but not defined; "hardware filter" | Define every word; plain words | "your debouncer: it is what makes the bounce invisible. The ESP32 has nothing built in to filter this out" |
| Pulls | k2 | "opposite logic" (logic undefined) | Plain words; same terms both sides | "the opposite meaning: active high"; on screen "opposite meaning: active low vs active high" |
| Payoff | recap / card | `next: two jobs at once → FreeRTOS` (old course order, and a promise); recap row "read every tick" not code | No promises; course order; code on screen | VO x2 + card "Next up: Core skills" (nothing said about its contents); recap rows are syntax-coloured calls, the last `vTaskDelay(pdMS_TO_TICKS(10))` → "polling every tick · one press, one count" |
| All | code | `CodeLine` / plain white `mono` code in Demo, Count, Read, Reset, Direction, Pull, Pulls, Payoff | Code on screen is syntax-coloured | local `CodeBlock` in `parts.tsx` (uses `highlightC`); every code fragment goes through it. **Not fixable here:** the Explainer call line (`src/components/Explainer.tsx` `CallLine`) is drawn uncoloured: shared change, see the report |
| All | say | edge-tts spellings ("GPIO set level", "ESP OK") | Your voice | the clone's house forms, as in `chips-and-boards` and the GPIO output video: "G P I O …", "E S P OK", "E S P error check", "app main", numbers as words, "kilo-ohms" |
| All | render | `out/1-basic-gpio/gpio-input.mp4`, stems path hard-coded, no `NUMBER` | Numbered render | `SECTION` + `NUMBER = 2` in `timeline.ts`; the audio script builds `out/1-basic-gpio/2-gpio-input-stems/` from them; `package.json` render path is the parent's edit |
| All | audio | the audio script read `PROBLEM.ledIn` (renamed) and had no sound for the new beats | — | cue fixed; clacks for the want's press and the lever, ticks for output/input, polling, active low, microamp, the printed line, "Next up" |
| — | FreeRTOS / interrupts | searched the VO and every card for "FreeRTOS", "task", "interrupt", "later", "next time", "we'll" | No promises | none left except "Next up: Core skills" (the old "Decisions" note about the interrupts video is marked superseded) |

> **v3 (narration pass):** VO rewritten to `SCRIPT.md` "Sound like a teacher, not a list";
> opens on the want ("Let's say you want your program to know when someone presses a button.")
> and the obvious first try (a button to ground, no pull → it floats); log lines are real QEMU
> output (`lab/`); cues are `vo-plan` word cues. Scenes and visuals unchanged. As built: 6:26
> (385.7 s). `VO` in `timeline.ts` is the script as built.

# GPIO input — storyboard v1 (as built)

> **Course order change** *(v4: superseded: `pwm` is now in Advanced GPIO, so the video before this one is `gpio` again; the VO names it "the GPIO output video")*: `pwm` then sat between `gpio` and this video, so "last time" no longer means the GPIO output video. r1 and s4 were reworded to not depend on it, and the payoff's "next:" pointed to the FreeRTOS section (v4: "Next up: Core skills", the next module's intro).

> **Under-the-hood scene cut** (rule "teach driving, not the engine", `AGENTS.md`). The scene, its VO and its sound were removed; the video goes straight from the second knob to the payoff. Its storyboard rows and facts are kept below, marked *(cut)*, for reference only.

Slug `gpio-input` · composition `GPIOInput` · `out/1-basic-gpio/2-gpio-input.mp4` (`NUMBER = 2`) · ~8 min · every claim → `FACTS.md`.
Sequel to the `gpio` (output) video: same board, same LED on GPIO 2, same visual language.
**No Arduino**: `app_main`, ESP-IDF driver calls, `vTaskDelay(pdMS_TO_TICKS(ms))`.

The program used throughout:

```c
#include <stdbool.h>
#include "driver/gpio.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"

#define LED    GPIO_NUM_2
#define BUTTON GPIO_NUM_18

void app_main(void)
{
    gpio_reset_pin(LED);
    gpio_set_direction(LED, GPIO_MODE_OUTPUT);

    gpio_reset_pin(BUTTON);
    gpio_set_direction(BUTTON, GPIO_MODE_INPUT);
    gpio_set_pull_mode(BUTTON, GPIO_PULLUP_ONLY);

    while (1) {
        bool pressed = (gpio_get_level(BUTTON) == 0);
        gpio_set_level(LED, pressed);
        vTaskDelay(pdMS_TO_TICKS(10));
    }
}
```

Scene 9 extends the loop to count presses (the 1 → 0 change + `printf`; v4: `ESP_LOGI` is taught later, in Core skills).

## Arc

| # | Scene | Job |
|---|---|---|
| 1 | Problem | the want; output drives / input listens (v4); a button wired pin → GND reads fine when pressed… and garbage when released: the pin floats |
| 2 | Answer | a lever held up by a weak spring (v4); a weak resistor holds it high; the button, stronger, pulls it low → **PULL-UP** lands |
| 3 | The circuit | button between GPIO 18 and GND, no external resistor; why GPIO 18; thresholds |
| 4 | `gpio_reset_pin(BUTTON)` | callback: known state — but **input off**, so it can't be read yet |
| 5 | `gpio_set_direction(BUTTON, GPIO_MODE_INPUT)` | input (listening) on, output (driving) off; forget it → reads 0 → "pressed" forever |
| 6 | `gpio_set_pull_mode(BUTTON, GPIO_PULLUP_ONLY)` | four modes; 45 kΩ / ~75 µA; GPIO 34–39 have none — and the call still returns ESP_OK |
| 7 | `gpio_get_level(BUTTON)` | 0 or 1, a whole number, not a result code; a snapshot; active low → `== 0` |
| 8 | Demo: button → LED | the whole program, real time; reads 100×/s (polling); ≤ 10 ms feels instant |
| 9 | Counting presses | level vs change; bounce (Ganssle's numbers); polling every 10 ms is the debouncer; `printf` |
| 10 | Second knob: pull-up vs pull-down | wiring + one word in code flips the logic; never both |
| 11 | ~~Under the hood~~ *(cut)* | `gpio_get_level` → `(hw->in >> 18) & 1` → GPIO_IN_REG; FUN_IE / FUN_WPU bits in IO_MUX_GPIO18_REG |
| 12 | Payoff | "Make it an input. Give it a pull. Read its level." → Next up: Core skills |

## 1 · Problem

| VO | Visual |
|---|---|
| p1 "Let's say you want your program to know when someone presses a button." | kicker "Let's say you want…"; a push-button, a finger presses it on "presses"; "does your program know?" |
| p1b "In the GPIO output video, your code drove a pin: it pushed the wire high or low." | left panel "the GPIO output video · the pin drives": the output video's pin driving an LED; pill "your code pushes the wire high or low" |
| p1c "This time, the pin listens instead: your code reads it, and gets back its level, high or low. A pin that listens is called an input." | right panel "this video · the pin listens": the input pin with "your code reads" box = 1; pill "your code reads it → its level, 1 or 0"; "= an input" on "input" |
| p2 "The obvious first try is to wire the button from a pin to ground, and read the pin. Press the button, and the pin is tied to zero volts, so your code reads zero." | first-try panel: GPIO 18 → button → GND, nothing else; scope "the pin's voltage · and what your code reads": press → 0 V → reads 0, ✓ "pressed → 0" |
| p3 "But when you let go, the pin is connected to nothing at all. It floats. It might read one, it might read zero, and it can change on its own." | button released → trace wanders through the grey band; reads flip 1 0 1 1 0…; score "pressed → 0 ✓ · released → floating ✗" (both kept) |
| p4 "So how do you give a pin a level when nothing is driving it?" | caption: the question |

## 2 · Answer

| VO | Visual |
|---|---|
| a0 "Think of a lever held up by a weak spring. Left alone, it rests up. Push it down, and your hand easily beats the spring. Let go, and the spring lifts it back up." | real-world example, alone and large: a lever on a pivot, a weak spring under its end ("weak spring" on "spring"); "rests UP"; the finger pushes it down on "Push" ("pushed DOWN"), lets go on "Let go", the spring lifts it |
| a1 "The fix works the same way. A weak resistor, one that lets only a trickle of current through, connects the pin to three point three volts. It holds the pin high, as long as nothing stronger is in charge." | the lever shrinks left, the pin diagram (the problem's) comes in beside it; the pull-up (45 kΩ to 3.3 V) fades in on "resistor"; mapping under the lever "spring = the pull-up · hand = the button"; pill "nothing pressing → held HIGH"; reads 1 |
| a2 "When you press the button, its direct path to ground is far stronger than the resistor, so the button wins, and the pin drops to zero." | button pressed: pin 0 V, reads 0; the lever goes down with every press; pill "button → its direct path to GND wins" |
| a3 "So released reads one, and pressed reads zero. That weak resistor is called a pull-up, because it pulls the pin up to high." | "released → 1  pressed → 0"; PULL-UP lands (springs in) on "pull" |

## 3 · The circuit

| VO | Visual |
|---|---|
| c1 "On the breadboard, one leg of the button goes to GPIO 18, and the other leg goes to ground. You don't need a resistor, because the ESP32 has the pull-up built in." | breadboard: WROOM-32E, GPIO 18 → push-button → GND; "✓ no resistor on the board · the pull-up is built into the chip"; "+ 45 kΩ pull-up, built in" on the GPIO 18 wire |
| c2 "So why GPIO 18? It isn't a strapping pin, one the chip reads at reset to decide how to start up. It isn't wired to the flash chip, where your program is stored. And it has a pull-up built in, which GPIO 34 to 39 don't have." | 34-cell GPIO strip: strapping pins 0 2 5 12 15 amber ("read at start-up"), 6–11 struck red ("wired to the flash chip"), 18 green ("plain GPIO with a built-in pull-up"), 34–39 red ("no pull resistors built in") |
| c3 "The chip's datasheet, its official spec sheet, guarantees that the pin reads one above two point four seven five volts, and zero below zero point eight two five volts. In between, it promises nothing, and that's exactly where a floating pin lives." | voltage axis: ≥ 2.475 V → 1, ≤ 0.825 V → 0, between → no promise; the floating trace replays inside the grey band |

## 4 · `gpio_reset_pin(BUTTON);`

| VO | Visual |
|---|---|
| r1 "In app_main, you start the same way as for an output: gpio_reset_pin, with the button's pin." | Explainer: `gpio_reset_pin(BUTTON);` + card pin · GPIO_NUM_18 (`#define BUTTON GPIO_NUM_18`) |
| r2 "It puts the pin in a known state: a plain GPIO, with its output, the driving side, off, and, to save power, a weak pull-up on. But the input, the listening side, is switched off too." | state card in plain words, rows lit on their words: plain GPIO ✓ · output (driving) off · weak pull-up on · input (listening) OFF (red); the pin diagram beside it, part lit per row |
| r3 "So right now, the pin can't be read at all. gpio_get_level returns zero, whatever the button does." | button presses on screen while `gpio_get_level(BUTTON)` → 0 every time; "the input is switched off, so the pin's level never reaches your code" |

## 5 · `gpio_set_direction(BUTTON, GPIO_MODE_INPUT);`

| VO | Visual |
|---|---|
| s1 "Next, gpio_set_direction makes it an input. It takes two arguments: the pin, and the mode, which is what the pin does." | Explainer: `gpio_set_direction(BUTTON, GPIO_MODE_INPUT);` + cards pin · mode ("what the pin does") |
| s2 "GPIO_MODE_INPUT switches the pin's input on, and leaves its output off. The pin listens to its wire, and never drives it." | pin diagram: the "input" switch closes (input: on), reads 1; "output (driving) off" box; chips "input (listening) on · output (driving) off"; pill "listens to its wire, never drives it" |
| s3 "If you forget this line, gpio_get_level always returns zero. With a button to ground, zero means pressed, so your program thinks the button is held down forever." | the three setup lines, the direction line struck red; button released but reads `0 0 0 …` → "pressed" ✗; verdict "your program sees the button held down — forever" |
| s4 "Input mode works on every GPIO, even thirty-four to thirty-nine. The error you saw on pin thirty-four in the GPIO output video only applies to outputs: those pins can listen, but they can't drive." | `gpio_set_direction(GPIO_NUM_34, GPIO_MODE_INPUT)` → ESP_OK ✓ vs the output mode on 34 struck; "can listen, can't drive" |

## 6 · `gpio_set_pull_mode(BUTTON, GPIO_PULLUP_ONLY);`

| VO | Visual |
|---|---|
| u1 "Then gpio_set_pull_mode chooses the pin's default level: the level it rests at when nothing else is driving it. Again, it takes two arguments: the pin, and the pull." | Explainer: `gpio_set_pull_mode(BUTTON, GPIO_PULLUP_ONLY);` + cards pin · pull ("the default level") |
| u2 "There are four choices: up only, down only, both at once, or none, which leaves the pin floating. GPIO_PULLUP_ONLY connects the built-in resistor to three point three volts, and disconnects the one to ground." | four choices, one lit per word; GPIO_PULLUP_ONLY chosen; pin diagram: pull-up switch closes, pull-down opens; card sub "pull-up connected · pull-down not" |
| u3 "That resistor is about forty-five kilohms, that's forty-five thousand ohms. When you press the button, about seventy-three microamps flow through it." | "about 45 kΩ = 45 000 Ω"; button pressed, current dots flow through the pull-up; `3.3 V ÷ 45 kΩ ≈ 73 µA` (datasheet "~75 µA") |
| u3b "A microamp is a millionth of an amp, so that is about eighty times less than the LED took, which is tiny, and harmless." | "1 µA (microamp) = a millionth of an amp"; bars: LED ≈ 5.9 mA vs pull-up ≈ 73 µA, "about 80× less" |
| u4 "gpio_reset_pin had already turned the pull-up on, but only as a side effect. Say it in your code, so the next person who reads it knows the button needs it." | the reset card's "pull-up on" row ↔ this line, linked; "side effect" → "say it on purpose" |
| u5 "On GPIO 34, there's no resistor to connect. The call prints an error in the log, but then returns ESP_OK anyway, so ESP_ERROR_CHECK won't catch it. Pins like that need a resistor on the board." | `gpio_set_pull_mode(GPIO_NUM_34, GPIO_PULLUP_ONLY);` → the real QEMU error line → "…then returns ESP_OK anyway"; verdict "ESP_ERROR_CHECK(…) sees ESP_OK — it won't stop you"; sketch: an external resistor to 3.3 V on the board |

## 7 · `gpio_get_level(BUTTON)`

| VO | Visual |
|---|---|
| g1 "Now you can read it. gpio_get_level takes the pin, and returns its level: one or zero." | Explainer: `int level = gpio_get_level(BUTTON);` + cards returns · int · 1 or 0, pin |
| g2 "Notice what it returns: a plain int, a whole number, not a result code like ESP_OK. There's no error to check, so don't wrap it in ESP_ERROR_CHECK, where a one would look like a failure." | `esp_err_t gpio_set_level(…)` (a result code) dimmed vs `int gpio_get_level(…)` (a whole number, nothing to check); `ESP_ERROR_CHECK(gpio_get_level(BUTTON));` struck red; "released → returns 1 · 1 is not ESP_OK → the program stops" |
| g3 "The value is a snapshot: the level at the moment you ask. It doesn't wait for a press, and it doesn't remember one." | pin trace with a short press; two reads either side of it, both 1: the press slips between |
| g4 "And with a pull-up, pressed reads zero. So compare the level with zero, and you get the answer you mean. This is called active low: zero means pressed." | `bool pressed = (gpio_get_level(BUTTON) == 0);` with 0 → true, 1 → false; "active low" on "active" |

## 8 · Demo: button → LED

| VO | Visual |
|---|---|
| d1 "Now put it all together. Set up the LED and the button. Then, forever: read the button, copy its state to the LED, and wait one tick." | full `main.c` (syntax-coloured), lines lit on their words; breadboard button + LED; scope GPIO 18 / GPIO 2; real time |
| d2 "Ten milliseconds is one tick, which is the shortest wait there is. So the loop reads the button about a hundred times a second, and in between, your program sleeps, which leaves the processor free." | read ticks along the scope 10 ms apart; "← asleep ~10 ms · processor free" on the delay line; reads-so-far counter |
| d2b "Reading a pin again and again like this is called polling." | pill "polling = reading the pin again and again" on "polling" |
| d3 "Press the button, and the LED follows within ten milliseconds. In one engineer's test, a delay of fifty milliseconds already felt instant." | a press lands → the LED follows; zoomed latency inset ≤ 10 ms vs 50 ms "feels instant" (Ganssle) |

## 9 · Counting presses

Loop becomes:

```c
int last = 1, presses = 0;
while (1) {
    int level = gpio_get_level(BUTTON);
    if (last == 1 && level == 0) {
        presses++;
        printf("presses: %d\n", presses);
    }
    last = level;
    vTaskDelay(pdMS_TO_TICKS(10));
}
```

| VO | Visual |
|---|---|
| e1 "Now let's count presses. Counting zeros doesn't work: if you hold the button for one second, that's a hundred zeros." | `if (gpio_get_level(BUTTON) == 0) presses++;` red; button held 1 s, 100 read cells fill in real time, counter races to 100 ✗ |
| e2 "A press is a change: one, then zero. So remember the last level, count a press only when the level drops from one to zero, and print the count." | the count loop (syntax-coloured, `printf`), lines lit on their words; the trace is drawn as time passes and drops on "drops"; the finger presses the button on the drop; "presses = 1 ✓"; the printed line `presses: 1` appears on "print" (panel "illustration · printf output (lab re-run pending)") |
| e3 "But zoom in on that drop, and you'll see that a real switch bounces. The metal contacts hit, spring apart, and hit again." | zoom into the drop (ms scale): the trace chatters 0/1 before settling; "to a fast reader, that looks like several presses" |
| e4 "The same engineer timed real switches. On average, they bounced for about one and a half milliseconds, and the worst one for six." | bracket "average ≈ 1.6 ms (1557 µs)"; dashed box "worst of the 16: 6.2 ms"; footnote "18 switches tested · two outliers set aside" |
| e5 "If you read the pin a million times a second, one press can count as several. If you read it every ten milliseconds, at most one reading lands inside the bounce, so one press gives one count." | two read-grids over the same bounce: every µs → several counts ✗; every 10 ms → at most one read inside the bounce → 1 ✓ |
| e6 "That one-tick delay is your debouncer: it is what makes the bounce invisible. The ESP32 has nothing built in to filter this out, so it's your code's job. Most switches settle well within ten milliseconds, but a bad one can bounce for longer." | `vTaskDelay(pdMS_TO_TICKS(10))` = your debouncer; card "the ESP32 has nothing built in that filters bounce out"; "most under 10 ms · a bad one can bounce longer" |

## 10 · Second knob: pull-up vs pull-down

| VO | Visual |
|---|---|
| k1 "You can also flip the whole thing around. Wire the button to three point three volts instead, and choose GPIO_PULLDOWN_ONLY." | split: left GPIO_PULLUP_ONLY + button to GND, right GPIO_PULLDOWN_ONLY + button to 3.3 V (right side in on "instead") |
| k2 "Now released reads zero, and pressed reads one. It's the same resistor and the same tiny current, but with the opposite meaning: active high." | tables released/pressed 1/0 vs 0/1, `pressed = (level == 0);` vs `== 1`; "same 45 kΩ · same ~73 µA"; "opposite meaning: active low vs active high" |
| k3 "Just never turn on both. Two equal resistors split the voltage in half, to about one point six five volts, right in the zone the datasheet doesn't promise." | GPIO_PULLUP_PULLDOWN: both resistors on, `3.3 V × 45 k ÷ (45 k + 45 k) = 1.65 V`; trace at 1.65 V in the grey band ✗ |

## 11 · Under the hood *(cut)*

| VO | Visual |
|---|---|
| i1 "So what does gpio_get_level really do? Follow it down." | `main.c` line |
| i2 "In the driver, there's no checking at all. It goes straight to the hardware layer." | `gpio.c` `gpio_get_level` (3 real lines) |
| i3 "And at the bottom, one line: read the input register, shift right by the pin number, and keep one bit." | `gpio_ll.h`: `return (hw->in >> gpio_num) & 0x1;` |
| i4 "That register holds the level of all thirty-two lower pins at once. Bit eighteen is your button." | GPIO_IN_REG @ 0x3FF4403C, 32 cells live; bit 18 flips with the press; TRM quote "Each bit represents a pin input value" |
| i5 "The setup calls each flip a bit in the pin's own IO MUX register: bit nine turns the input on, bit eight connects the pull-up." | IO_MUX_GPIO18_REG @ 0x3FF49070: FUN_IE (9) ← set_direction, FUN_WPU (8) ← set_pull_mode, FUN_WPD (7) = 0 |

## 12 · Payoff

| VO | Visual |
|---|---|
| x1 "So: make the pin an input, give it a pull, and read its level. That's a GPIO input." | "Make the pin an input, give it a pull, and read its level." → "That's a GPIO input." + recap (syntax-coloured calls): set_direction → the pin listens · set_pull_mode → a default level · 45 kΩ · get_level → 0 or 1 · right now · vTaskDelay(pdMS_TO_TICKS(10)) → polling every tick · one press, one count |
| x2 "Next up: Core skills." | "Next up: Core skills" (no claim about its contents) |

## Decisions (taken when producing)

1. **Pin:** GPIO 18 (non-RTC pad: its pull-up is one IO_MUX bit).
2. **Scope:** polling + software debounce only. *(v1 note "interrupts are the next video" superseded: the next video is set by the course order, now Core skills.)*
3. **`gpio_config`:** not used here; each call is taught on its own. *(v1 note about deferring it to the interrupts video superseded; no promise on screen.)*
4. **v4:** the count loop prints with `printf` (taught in first-project), not `ESP_LOGI` (taught in Core skills); the printed line is an illustration until lab variant 2 is re-run in QEMU.
