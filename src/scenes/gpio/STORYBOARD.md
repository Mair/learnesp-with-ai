# GPIO — storyboard v4 (review pass, 28 Nov 2026)

> **v4 (review pass, 28 Nov 2026):** the source was checked line by line against the rules added
> after v3 (`AGENTS.md`: teach driving not the engine, every term defined, the course is organic;
> `SCRIPT.md`: define every word with a picture, the problem arc, show it moving, no promises;
> `STYLE.md`: code on screen is syntax-coloured; numbered renders; the author's cloned voice).
> Findings and fixes are in the table below; the per-line tables that follow are the v4 script as
> built. Cues are `w(line, word)`; the timeline's generated `VO_AT / SCENE_DUR / VO_WORDS` block
> was re-planned here with the edge-tts voice only (no voice reference on this machine), so **the
> Linux run must re-run `vo-plan.ts gpio` with `chatterbox:mair` before the audio build**.
> Render: `out/1-basic-gpio/1-gpio.mp4`, stems `out/1-basic-gpio/1-gpio-stems/` (`NUMBER = 1`).
> Length with the edge-tts plan: 553 s (9:13), up from 6:35 in v3; the definitions are what grew it
> (problem 37 → 63 s, circuit 72 → 112 s, reset 34 → 58 s). The clone's timing will differ.

## v4 findings

| Scene | Line / view | What fails | Rule | Fix |
|---|---|---|---|---|
| all | `timeline.ts` | no `NUMBER`; audio script hard-codes `out/1-basic-gpio/gpio-stems` | numbered renders (`AGENTS.md`) | `export const NUMBER = 1`, `SECTION = '1-basic-gpio'`; `gpio-audio.ts` builds the stems path from them. `package.json` render path → `out/1-basic-gpio/1-gpio.mp4` (parent) |
| all | `VOICE` | edge-tts voice | your voice | `VOICE = 'chatterbox:mair'` (last edit); every `say` re-spelt for the clone: `G P I O two`, `G P I O set level`, `E S P OK`, `Wroom`, `I O two`, `kilo-ohm`, numbers as words |
| all | Explainer call line, `CodeLine` | code drawn plain white | code on screen is syntax-coloured (`STYLE.md`) | every code fragment inside the video's own views now goes through `highlightC()` (new `CodeBlock` in `parts.tsx`; `Problem`, `Answer`, `Reset` name view, `Direction` fail/start, `Write` level/value, `Blink`, `Delay` loop/round, `Payoff` recap). The big call line is drawn by the shared `Explainer` (`src/components/Explainer.tsx`), which is out of this lane's boundary: see the report for the shared change |
| 1 problem | p1 | "LED" undefined | define every word | "…an LED, which is a small light." |
| 1 problem | p2 | "pin", "GPIO 2" undefined; "chip" fine | define every word | new p2: a pin is a metal leg of the chip, how code reaches the outside world; "This one is called GPIO 2" (pill on the LED panel) |
| 1 problem | p3 | "returns", "ESP_OK" undefined; "Flash" bare | define every word | "Flash it onto the board… hands back a result… ESP_OK means it found nothing wrong" + a return-value label under the ESP_OK pill; split into p3 / p3b |
| 1 problem | p4 | "reset", "listening", "driving" undefined; two ideas in one line | define every word · one idea per line | p4 defines reset ("the moment the chip starts up") and listening ("reads what's on its wire"); p4b defines driving ("push it high itself") |
| 1 problem | view | the first try's ✓/✗ are on the picture, but the answer isn't shown on the same picture | the problem arc (`SCRIPT.md`) | `ProblemPicture` is shared with the answer scene: same code panel + LED, one line added, ✓ the LED lights |
| 2 answer | a1 | three steps in one breath; "output", "level" undefined; the view was an "inside the pin" diagram with an "output enable" gate | pacing · define every word · the answer on the same picture | a1 / a1b / a1c / a1d: one step per line, output = "drives its wire instead of only listening", level = "which of the two the pin is at"; the picture is the problem's; the LED lights on "lights" |
| 2 answer | a2 | the G·P·I·O words land but aren't tied to listening/driving | define every word | a2b: output = drive, input = listen, general purpose = your code decides; one definition under each letter |
| 3 circuit | c1 | "circuit", "module", "resistor", "ohm", "ground" said in one line with no definition | define every word · one idea per line | c1 (circuit = the complete loop), c1b (the path), c1c (module, ground), c1d (resistor, ohms); a definitions strip under the wiring picture, each pill on its word |
| 3 circuit | c2 | "volts", "current" undefined | define every word | c2: volts = how hard the pin pushes; c2b: current = the flow of electricity |
| 3 circuit | c3 | "schematic", "drops", "milliamps" undefined; four numbers in one line | define every word · fewer numbers | c3 (schematic = drawn with symbols), c3b (the LED uses up ~2 V → 1.3 V), c3c (≈ 6 mA; milliamps measure current) |
| 3 circuit | c4 | "uploading" vs "flash" (two words for one idea); "flash chip" undefined | one word per idea | "the flash chip, where your program is stored"; "the serial line that flashes your program and prints the log"; legend pill updated |
| 3 circuit | c5 | "boot" undefined | define every word | "how to boot, that is, how to start up" |
| 4 reset | r1 | "app_main", "argument" undefined; `LED` never explained as a name for `GPIO_NUM_2` | define every word · every identifier the VO names is on screen | r1 defines app_main ("where your program starts") and argument ("the value inside the brackets"); new r1b + `NameView`: `#define LED GPIO_NUM_2` |
| 4 reset | r2 | "package" vs "module" (two words) | one word per idea | "not where the pin sits on the module… the twenty-fourth pin, and its label says IO2" |
| 4 reset | r4 / StateView | the view shows the **driver source** of `gpio_reset_pin` (gpio.c), with `gpio_hal_func_sel`; "known state", "plain GPIO", "pull-up", "floating" undefined | teach driving, not the engine · define every word | source panel removed; a plain-words state card (what it is · listening · driving · pull-up) + a pull-up picture (3.3 V → weak resistor → pin; floating trace vs held high); r4 / r4b define each word |
| 5 direction | s1 | "mode" undefined | define every word | "the mode, which is what the pin does: output, input, or both" |
| 5 direction | s2 | "output driver" (engine word); "only listening" contradicts r4 (input off) | teach driving · one word per idea | "switches the pin's output on. Until now, the pin wasn't driving anything"; the diagram's gate is labelled `output: on/off` |
| 5 direction | s3 / ModesView | the view shows **mode bits** (`OD · output · input` from gpio_types.h) and quotes the header; the VO names `gpio_get_level`, which is taught in the next video | teach driving · course order | plain two-row table: drives its wire · listens to it; VO: "the pin drives its wire, but it no longer listens… if you ever need both at once, GPIO_MODE_INPUT_OUTPUT"; no `gpio_get_level` |
| 5 direction | s4 | "logs", `ESP_ERR_INVALID_ARG` undefined; the wrong line drawn white with a red token | define every word · wrong line all red | "prints an error in the log… which means one of the arguments was wrong"; the line is drawn all red |
| 5 direction | s5 | `ESP_ERROR_CHECK` not explained; "abort()" on screen | define every word · plain words | "a wrapper you put around a call. It checks the result for you…"; "then the program stops, and the chip restarts" |
| 5 direction | s6 / StartView | the view is **`GPIO_OUT_REG` bits with the TRM reset value**; VO says "waits in its register" | teach driving, not the engine | a `?` → `0` card ("nobody promises high or low: it could flash the LED for an instant" → "the pin remembers the level you set"); VO: "The pin remembers the level, and starts there as soon as it becomes an output" |
| 6 write | d3 | 2.64 V / 0.33 V spoken: numbers that don't change what the learner types; "digital" undefined | fewer numbers · define every word | VO: "High is always close to three point three volts, and low is always close to zero… that's what digital means: two levels, with nothing in between"; the bands keep their exact numbers on screen (caption + picture) |
| 6 write | d4 / ValueView | the view quotes **`gpio_ll.h`** (`if (level) → out_w1ts`) | teach driving, not the engine | `uint32_t level` from the public header (coloured) + `esp_err_t` explained on screen; `gpio_set_level(LED, 0)` → LOW, `(LED, 7)` → HIGH |
| 6 write | d5 | "writes one register" | teach driving | "sets the pin, returns ESP_OK, and comes straight back" |
| 7 blink | b1 | setup and four loop steps in one breath | pacing: steps, one per line | b1 / b1b / b1c, the loop's steps as short sentences in `say` ("Set it high. Wait half a second. …") |
| 8 delay | y1 | "FreeRTOS" undefined | define every word | "FreeRTOS, the small operating system inside ESP-IDF that runs your program" (caption) |
| 8 delay | y3 / RoundView | the view shows the **`pdMS_TO_TICKS` macro source** and quotes tasks.c | say what happens, not the code path | the arithmetic only (ms × 100 ÷ 1000, whole ticks); `vTaskDelay(0)` coloured; "a delay of zero ticks doesn't wait at all" |
| 8 delay | y4 / SleepView | "task", "blocked", "CPU" undefined; "a bit in a register" + `GPIO_OUT_REG · bit 2` on screen | define every word · teach driving | y4: task = a running program, blocked = asleep until the time is up; y4b: "the processor is free… the pin keeps its level by itself"; the register box is now "the pin holds its level by itself" |
| 8 delay | y5 / WdtView | "task watchdog", "idle task" undefined; "priority 1, CPU 0" on screen (module 8 concepts) | define every word · course order | "your loop never sleeps, so nothing else ever gets a turn… the task watchdog… a check built into ESP-IDF that warns you when that happens"; IDLE0 glossed on screen as "the task that should get a turn" |
| 8 delay | y6 | "We'll come back to that later in the course." + a "hold that thought…" pill | no promises about the course | "…so the LED just looks dimmer, not off."; pill replaced by "it's still blinking, far too fast to see" |
| 9 current | k2 | "kilohm" undefined | define every word | "one kilohm, that's a thousand ohms" (+ on screen) |
| 9 current | k3 | "signal, not a power supply" is terse | plain words | "a pin is there to send a signal, on or off, not to power things" |
| 9 current | k4 | "relay", "transistor", "load" undefined | define every word | relay and load dropped; "a transistor, a small electronic switch that can handle the big current, and the transistor switches the motor" |
| 10 payoff | card | `next: input` on the last recap card; no spoken next-up | the only forward reference is the next video, as a proper line | x2 "Next up: GPIO input, where your code reads a button." + a Next-up line under the recap; the card now says "nothing in between" |
| 10 payoff | recap | code names in plain cyan | code is syntax-coloured | `highlightC()` on each recap key |

Kept as they were (checked, no rule fails): the circuit's Ohm's-law chain (it decides which resistor the learner picks: the second knob), the strapping-pin beat, the blink in real time, the 50-tick sweep in a real half second, the dimmer beat (the clicks fade as the blinks fuse), the second knob's budget bars.

Bigger recommendations that were **not** done here (conservative pass): see the report.

## v4 script, per scene (as built; `text` as written, the clone reads `say`)

### 1 · Problem — `Problem.tsx` (`ProblemPicture`: code left, the LED on its pin right)

| VO | Visual |
|---|---|
| p1 "Let's say you want your code to switch on an LED, which is a small light." | LED panel in, dark |
| p2 "The LED is wired to one of the chip's pins. A pin is a metal leg of the chip, and it's how your code reaches the outside world. This one is called GPIO 2." | pill `a pin` → `pin · GPIO 2` + "a metal leg of the chip · how code reaches the outside" |
| p2b "The obvious first try is a single line: gpio_set_level, with the pin, and a one for on." | `main.c` panel: `gpio_set_level(LED, 1);` (coloured) |
| p3 "Flash it onto the board, and the call returns ESP_OK. Every ESP-IDF call hands back a result like this when it is done, and ESP_OK means it found nothing wrong." | the line runs; `→ returns ESP_OK` pill; "the return value: the result the call hands back · ESP_OK = nothing wrong"; QEMU log `gpio_set_level returned ESP_OK` ✓ no error |
| p3b "So there's no error at all, but the LED stays dark." | ✗ the LED stays dark |
| p4 "That's because at reset, the moment the chip starts up, every pin is only listening: it reads what's on its wire, but it doesn't push anything onto it." | pills `at reset (start-up) · every pin only listens`, `listening · reads its wire` |
| p4b "To light the LED, the pin has to drive the wire: push it high itself. Until it is allowed to drive, setting the level changes nothing." | "driving = pushing the wire high or low · not allowed yet" |
| p5 "So how do you make a pin switch something on?" | caption |

### 2 · Answer — `Answer.tsx` (the same picture)

| VO | Visual |
|---|---|
| a1 "It takes two steps." | the same two panels |
| a1b "First, you make the pin an output, so it drives its wire instead of only listening to it." | `gpio_set_direction(LED, GPIO_MODE_OUTPUT);` drops in above, lit; pill ① + "output = the pin drives its wire…" |
| a1c "Then you set its level: one for high, zero for low. The level is simply which of the two the pin is at." | `gpio_set_level(LED, 1);` lit; pill ② + "level = which of the two the pin is at" |
| a1d "With a one, the pin goes high, and the LED lights." | LED on; `GPIO 2 · driving · HIGH 3.3 V`; ✓ the LED lights |
| a2 "A pin that can do this is called a GPIO: a general-purpose input/output pin." | the picture shrinks away; G·P·I·O lands letter by letter, the words on their cues |
| a2b "Output means it can drive its wire, input means it can listen to it, and general purpose means your code decides which." | under O: "drives its wire" · under I: "listens to its wire" · under G: "your code decides which" |

### 3 · The circuit — `Circuit.tsx` (Explainer: `GPIO 2 → 220 Ω → LED → GND`, four cards)

| VO | Visual |
|---|---|
| c1 "Before the code, let's look at the circuit. A circuit is the complete loop that electricity flows round." | wiring view; pill "circuit = the complete loop" |
| c1b "This one runs from GPIO 2 on the module, through a resistor, into the long leg of the LED, and out of the short leg to ground." | the parts draw on, one card each |
| c1c "The module is the metal-lidded part that holds the chip, and ground is the circuit's zero-volt point, where the loop ends." | pills "module = holds the chip", "ground = the 0 V point" |
| c1d "The resistor is a part that holds back the flow. This one is two hundred and twenty ohms, and ohms measure how much it holds back." | pill "resistor = holds back the flow · ohms (Ω) = how much" |
| c2 "When the pin is high, it sits at about three point three volts. Volts measure how hard the pin pushes." | pin HIGH · 3.3 V; pill "volts (V) = how hard it pushes" |
| c2b "That push drives current, the flow of electricity, out of the pin, through the resistor and the LED, to ground, and the LED lights." | current dots run the loop; the LED lights; pill "current = the flow" |
| c3 "Here's the same loop drawn as a schematic, which means with symbols instead of the real parts." | schematic view; pill "schematic = the circuit drawn with symbols" |
| c3b "The LED uses up about two volts of the three point three, which leaves one point three volts across the resistor." | ≈ 2.0 V bracket on the LED, 1.3 V on the resistor; `3.3 V − 2.0 V = 1.3 V` |
| c3c "One point three volts across two hundred and twenty ohms gives about six milliamps, and milliamps measure how much current flows." | `1.3 V ÷ 220 Ω ≈ 5.9 mA`; "mA = milliamps, the unit of current" |
| c4 "So why GPIO 2, and not just any pin? Pins thirty-four to thirty-nine can only be inputs: they listen, but they can't drive. Pins six to eleven are wired to the flash chip, where your program is stored. And pins one and three carry the serial line that flashes your program and prints the log." | the GPIO map: 34–39 struck, 6–11 struck, 1 & 3 grey ("the serial line (flashing + log)"), the rest green |
| c5 "GPIO 2 is also a strapping pin: the chip reads it at reset to decide how to boot, that is, how to start up. Wired to ground through the LED, it stays low, and low is safe for both booting and flashing." | strapping pins 0 · 2 · 5 · 12 · 15; reset → chip reads GPIO 2 → reads 0 → ✓ boots · ✓ flashing |
| c6 "Many boards already have an LED on GPIO 2, but not all of them, so check yours." | ✓ many dev boards · DevKitC: power LED only → check your board's pinout |

### 4 · `gpio_reset_pin(LED);` — `Reset.tsx`

| VO | Visual |
|---|---|
| r1 "Now for the code. In app_main, where your program starts, the first call is gpio_reset_pin. It takes one argument, the value inside the brackets, and that's the pin." | call + card `pin · GPIO_NUM_2` |
| r1b "LED here is just a name: at the top of the file, we defined LED as GPIO_NUM_2." | `NameView`: `#define LED GPIO_NUM_2` lit; "wherever the code says LED, it means GPIO_NUM_2" |
| r2 "That's the GPIO number, not where the pin sits on the module. On the WROOM module, GPIO 2 is the twenty-fourth pin, and its label says IO2." | the WROOM-32E, all 38 pins; pin 24 lights; `pin 24 = IO2 = GPIO 2` |
| r3 "The ESP32 has thirty-four GPIO pins, and twenty-eight of them can be outputs." | 34-cell strip; 34–39 struck ("listen, can't drive") |
| r4 "Resetting puts the pin back to a known starting point, whatever it was doing before: a plain GPIO pin, not listening and not driving." | state card: what it is · listening off · driving off; the pin's wire floating (red wandering trace) |
| r4b "It also switches on a weak pull-up: a large resistor inside the chip that gently holds the pin high, so it isn't left floating, drifting somewhere between high and low." | pull-up row; the picture: 3.3 V → pull-up (~45 kΩ, weak) → pin; the trace settles HIGH "held gently high · not floating" |

### 5 · `gpio_set_direction(LED, GPIO_MODE_OUTPUT);` — `Direction.tsx`

| VO | Visual |
|---|---|
| s1 "Next, gpio_set_direction makes the pin an output. It takes two arguments: the pin, and the mode, which is what the pin does: output, input, or both." | call + cards `pin`, `mode · what the pin does` |
| s2 "GPIO_MODE_OUTPUT switches the pin's output on. Until now, the pin wasn't driving anything. Now it can drive the wire high or low." | the pin diagram: the `output: off` gate closes → `output: on`; before: not driving → now: driving; high → 3.3 V, low → 0 V |
| s3 "It's output only, though: the pin drives its wire, but it no longer listens to it. If you ever need both at once, there's GPIO_MODE_INPUT_OUTPUT." | two rows: `GPIO_MODE_OUTPUT` ✓ drives · ✗ doesn't listen; `GPIO_MODE_INPUT_OUTPUT` ✓ drives · ✓ listens |
| s4 "What if you try this on a pin that can't drive, like thirty-four? It prints an error in the log, and returns ESP_ERR_INVALID_ARG, which means one of the arguments was wrong." | the line in red; the QEMU log `E (3226) gpio: io_num=34 can only be input`; returns ESP_ERR_INVALID_ARG = one of the arguments was wrong |
| s5 "ESP_ERROR_CHECK is a wrapper you put around a call. It checks the result for you, and if the result is not ESP_OK, it prints where the problem is and stops the program, instead of letting the mistake slip by." | `ESP_ERROR_CHECK(…)` (amber); "a wrapper around the call: it checks the result for you"; the QEMU `ESP_ERROR_CHECK failed: …` line; "then the program stops, and the chip restarts"; ✓ the mistake can't slip by |
| s6 "One more detail: nobody promises which level the pin starts at the moment its output switches on. If that matters, call gpio_set_level first. The pin remembers the level, and starts there as soon as it becomes an output." | `?` card ("it could flash the LED for an instant") → `gpio_set_level(LED, 0);` before `gpio_set_direction` → `0` ("the pin remembers the level you set") → ✓ switches on already LOW |

### 6 · `gpio_set_level(LED, 1);` — `Write.tsx`

| VO | Visual |
|---|---|
| d1 "Then gpio_set_level sets the level. It takes two arguments: the pin, and the level, which is one for high and zero for low." | call + cards |
| d2 "A one drives the pin to three point three volts, and the LED lights. A zero pulls it to zero volts, and the LED goes dark." | `gpio_set_level(LED, 1)` / `(LED, 0)` (coloured, the value amber); voltmeter 3.3 V → 0 V; the LED |
| d3 "High is always close to three point three volts, and low is always close to zero. Those are the only two levels a digital output gives you, and that's what digital means: two levels, with nothing in between." | the two green bands (HIGH ≥ 2.64 V, LOW ≤ 0.33 V on screen), hatched "no third level"; "that's what digital means…" |
| d4 "The level is a whole number. Zero is low, and any number that isn't zero counts as high." | the public prototype with `uint32_t level` amber; "esp_err_t = the kind of result it returns"; `(LED, 0)` → LOW, `(LED, 7)` → HIGH ✓ |
| d5 "And the call doesn't wait. gpio_set_level sets the pin, returns ESP_OK, and comes straight back. The pin then holds that level on its own, until you set it again." | CPU lane (the call is a sliver, the next lines run) + the pin trace held HIGH; ✓ returns ESP_OK at once |

### 7 · Blink — `Blink.tsx` (the whole `main.c`, coloured; real time)

| VO | Visual |
|---|---|
| b1 "Put it all together, and you get a blinking LED." | the program, the LED panel, the scope |
| b1b "In app_main, you reset the pin, and make it an output." | `gpio_reset_pin`, `gpio_set_direction` light in turn |
| b1c "Then, forever: set it high, wait half a second, set it low, wait half a second." (`say`: one short sentence per step) | from "high" the loop runs for real: live line, LED, scope and the click track all from `blinkHigh()` |
| b2 "The LED turns on and off about once a second, for as long as the board has power." | `HIGH 500 ms + LOW 500 ms = 1 s · 1 blink per second` |

### 8 · `vTaskDelay(pdMS_TO_TICKS(500));` — `Delay.tsx`

| VO | Visual |
|---|---|
| y1 "To wait, you ask FreeRTOS, the small operating system inside ESP-IDF that runs your program. You call vTaskDelay, with the time converted by pdMS_TO_TICKS." | call + cards `FreeRTOS · vTaskDelay`, `ms → ticks`; caption defines FreeRTOS |
| y2 "FreeRTOS counts time in ticks. By default, it ticks a hundred times every second, so one tick is ten milliseconds, and five hundred milliseconds is fifty ticks." | 100 ticks every second · 1 tick = 10 ms · `pdMS_TO_TICKS(500) = 50 ticks`; the 50 ticks sweep in a real half second |
| y3 "The conversion rounds down. If you ask for five milliseconds, you get zero ticks, and a delay of zero doesn't wait at all." | `ms × 100 ÷ 1000 = ticks`, whole ticks only; `pdMS_TO_TICKS(5) = 0.5 → 0 ticks`; `vTaskDelay(0);` → no wait |
| y4 "FreeRTOS calls a running program a task, so app_main is your task. While it waits, it's blocked: FreeRTOS puts it to sleep until the time is up." | lanes: your task (= app_main, running) · blocked · asleep for 50 ticks |
| y4b "That leaves the processor free for other work, and the pin keeps its level by itself, because nothing has to keep holding it high." | processor lane "free for other work ✓"; GPIO 2 trace stays HIGH; "the pin holds its level by itself" |
| y5 "If you take the delays out, your loop never sleeps, so nothing else ever gets a turn. After five seconds, the task watchdog complains: that's a check built into ESP-IDF that warns you when that happens." | the two delays struck; 5 s bar; the QEMU `task_wdt` lines; "task watchdog = a check built into ESP-IDF…; IDLE0 in the log is the task that should get a turn" |
| y6 "And the pin flips far too fast to see, so the LED just looks dimmer, not off." | the scope speeds up until the blinks fuse; the LED settles dim; "it's still blinking, far too fast to see" |

### 9 · Second knob: current — `Current.tsx`

| VO | Visual |
|---|---|
| k1 "Your code decides whether the LED is on or off. The resistor decides how much current flows, and so how bright it is." | pills code → on/off · resistor → how much current → how bright; the schematic with current dots |
| k2 "With two hundred and twenty ohms, you get about six milliamps. With one kilohm, that's a thousand ohms, you get about one point three milliamps, and the LED is dimmer." | 220 Ω ≈ 5.9 mA → 1 kΩ (= 1000 Ω) ≈ 1.3 mA; the dots slow, the LED dims |
| k3 "But remember, a pin is there to send a signal, on or off, not to power things. By default, it can deliver about twenty milliamps, and about forty at most." | budget bars: LED + 220 Ω ≈ 5.9 mA ✓; default ~20 mA · max ~40 mA |
| k4 "A motor, or a long strip of LEDs, needs far more than that. For those, the pin switches a transistor, a small electronic switch that can handle the big current, and the transistor switches the motor." | motor · LED strip bar runs off the scale; GPIO 2 → switches → transistor ("a small electronic switch for big currents") → switches → the motor ✓ |

### 10 · Payoff — `Payoff.tsx`

| VO | Visual |
|---|---|
| x1 "So: make the pin an output, then set its level. That's GPIO." | the two halves, then "That's GPIO." and the recap (code keys coloured): a known starting point · the pin drives its wire · the pin holds it · ticks, the processor is free · HIGH or LOW, nothing in between |
| x2 "Next up: GPIO input, where your code reads a button." | "Next up: GPIO input — your code reads a button" |

---

# GPIO — storyboard v3 (narration pass)

> **v3 (narration pass, after the queues / mutexes reviews):** the VO is rewritten to
> `SCRIPT.md` "Sound like a teacher, not a list": whole sentences, signposts, transitions, no
> headline fragments ("Two steps.", "Which pin? Not just any."). It opens on the want: "Let's say
> you want your code to switch on an LED." → the obvious first try (`gpio_set_level` alone) →
> ESP_OK, no error, the LED stays dark → why → "So how do you make a pin switch something on?".
> Every log line on screen is now real QEMU output (`lab/`). The timeline moved to `vo-plan`
> word cues (`w(line, word)`), so wording changes re-time the picture. Scenes, visuals and facts
> are otherwise unchanged. As built: 6:35 (394.6 s). `VO` in `timeline.ts` is the script as built;
> the per-line tables below are v2.

# GPIO — storyboard v2 (pure ESP-IDF, draft for approval)

> **Course sections:** PWM moved to section 3 (Advanced GPIO), so y6 no longer promises it next ("We'll come back to that.") and the payoff's "next:" points to GPIO input.

> **Under-the-hood scene cut** (rule "teach driving, not the engine", `AGENTS.md`). The scene, its VO and its sound were removed; the video goes straight from the second knob to the payoff. Its storyboard rows and facts are kept below, marked *(cut)*, for reference only.

Slug `gpio` · composition `GPIO` · `out/1-basic-gpio/gpio.mp4` · ~5½ min · every claim → `FACTS.md`.
**No Arduino**: `app_main`, ESP-IDF driver calls, `vTaskDelay(pdMS_TO_TICKS(ms))`.

The program used throughout (same calls as ESP-IDF's own `get-started/blink` example):

```c
#include "driver/gpio.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"

#define LED GPIO_NUM_2

void app_main(void)
{
    gpio_reset_pin(LED);
    gpio_set_direction(LED, GPIO_MODE_OUTPUT);

    while (1) {
        gpio_set_level(LED, 1);
        vTaskDelay(pdMS_TO_TICKS(500));
        gpio_set_level(LED, 0);
        vTaskDelay(pdMS_TO_TICKS(500));
    }
}
```

## Arc

| # | Scene | Job | vs v1 |
|---|---|---|---|
| 1 | Problem | `gpio_set_level(LED, 1)` returns `ESP_OK`… and the LED stays dark | rewritten |
| 2 | Answer | make it an output, set its level → G·P·I·O | same |
| 3 | The circuit | pin → 220 Ω → LED → GND; Ohm's law; which pins; strapping | same |
| 4 | `gpio_reset_pin` | the pin number; a known state (GPIO, in/out off, pull-up on) | new (replaces half of pinMode) |
| 5 | `gpio_set_direction` | the output driver; OUTPUT is output-*only*; bad pin → `ESP_ERR_INVALID_ARG` / `ESP_ERROR_CHECK`; level first | new (replaces pinMode) |
| 6 | `gpio_set_level` | 1/0 → 3.3 V/0 V; guaranteed bands; any non-zero = high; returns at once | rewritten (was digitalWrite) |
| 7 | Blink | the whole `app_main`, real time | rewritten |
| 8 | `vTaskDelay(pdMS_TO_TICKS(500))` | ticks (100 Hz → 50 ticks), rounding down to 0, blocked = CPU free, no delay → watchdog + dimmer | rewritten (was delay) |
| 9 | Second knob: current | code = on/off, resistor = how much; signal, not supply | same |
| 10 | ~~Under the hood~~ *(cut)* | `gpio_set_level` → `gpio_ll_set_level` → `out_w1ts` → register; `gpio_set_direction`'s writes | Arduino layer removed |
| 11 | Payoff | "Make it an output. Set its level. That's GPIO." | recap updated |

## 1 · Problem

| VO | Visual |
|---|---|
| p1 "You've written a line of code, and on the breadboard there's an LED." | `main.c`: `app_main` with `gpio_set_level(LED, 1);` · breadboard LED, dark |
| p2 "But right after reset, every ESP32 pin is listening, not driving. So this call returns ESP_OK, and the LED stays dark." | pin card `GPIO 2 · listening`; line runs → green `ESP_OK` badge; LED stays dark; ✗ the LED stays dark |
| p3 "So how do you make a pin switch something on?" | caption |

## 4 · `gpio_reset_pin(LED);`

| VO | Visual |
|---|---|
| r1 "In app_main, start with gpio_reset_pin. It takes one thing: the pin." | call + card `pin · GPIO_NUM_2` |
| r2 "The pin is a GPIO number, GPIO_NUM_2, not the pin's position on the board. The ESP32 has thirty-four GPIOs, and twenty-eight of them can be outputs." | ✗ "the 2nd pin on the header" / ✓ "the label: IO2 · GPIO_NUM_2"; 34-cell strip, 34–39 struck |
| r3 "Reset puts it in a known state: a plain GPIO, input off, output off, and a weak pull-up, so it isn't left floating." | register-card rows lighting from the real source: function = GPIO · input off · output off · pull-up on (~45 kΩ) · pull-down off · interrupt off |

## 5 · `gpio_set_direction(LED, GPIO_MODE_OUTPUT);`

| VO | Visual |
|---|---|
| s1 "Then gpio_set_direction makes it an output. It takes two things: the pin, and the mode." | call + cards |
| s2 "GPIO_MODE_OUTPUT switches on the pin's output driver. Until now it was only listening. Now it can drive the wire high or low." | the pin diagram: output-enable closes; listening → driving |
| s3 "It's output only, though. The input is switched off, so gpio_get_level would always read zero. To read the pin back, use GPIO_MODE_INPUT_OUTPUT." | mode bits: OUTPUT = 0b010 (input ✗) vs INPUT_OUTPUT = 0b011; `gpio_get_level(LED) → 0` with the header's @warning quoted |
| s4 "Try it on a pin that can't drive, like thirty-four. It logs an error and returns ESP_ERR_INVALID_ARG. Put the call inside ESP_ERROR_CHECK, and that error stops the program instead of slipping by." | `gpio_set_direction(GPIO_NUM_34, GPIO_MODE_OUTPUT)` → `E (…) gpio: io_num=34 can only be input` → `ESP_ERR_INVALID_ARG (0x102)`; `ESP_ERROR_CHECK(…)` → `ESP_ERROR_CHECK failed: esp_err_t 0x102 (ESP_ERR_INVALID_ARG)` → abort |
| s5 "And the datasheet doesn't promise which level the pin starts at. If that matters, call gpio_set_level first. The level waits in its register, and the pin starts there the moment its output turns on." | GPIO_OUT bit 2 = `?` → `gpio_set_level(LED, 0)` before `gpio_set_direction` → bit = 0 → output on, starts LOW |

## 6 · `gpio_set_level(LED, 1);`

| VO | Visual |
|---|---|
| d1 "Then gpio_set_level sets the level. It takes two things: the pin, and the level: one for high, zero for low." | call + cards |
| d2 "One drives the pin to three point three volts, and the LED lights. Zero pulls it to zero volts, and it goes dark." | voltmeter + LED |
| d3 "The datasheet guarantees high is at least two point six four volts, and low is at most zero point three three. Those are the only two levels a digital output gives you." | the two green bands, nothing between |
| d4 "The level is a whole number, and any number that isn't zero counts as high." | `uint32_t level` · `if (level)` from gpio_ll.h · `gpio_set_level(LED, 7)` → HIGH |
| d5 "And it doesn't wait. gpio_set_level writes one register, returns ESP_OK, and the pin holds that level on its own until you write it again." | CPU lane + pin trace |

## 7 · Blink

| VO | Visual |
|---|---|
| b1 "Put it together and you get a blinking LED. In app_main, reset the pin and make it an output. Then, forever: high, wait half a second, low, wait half a second." | the whole `main.c`, lines lit; LED; scope; real time |
| b2 "On, off, about once a second, for as long as it has power." | 1 s period bracketed |

## 8 · `vTaskDelay(pdMS_TO_TICKS(500));`

Cards: `pdMS_TO_TICKS(500)` (ms → ticks) and `vTaskDelay` (blocks your task).

| VO | Visual |
|---|---|
| y1 "To wait, you ask FreeRTOS: vTaskDelay, with the time converted by pdMS_TO_TICKS." | call + cards |
| y2 "FreeRTOS counts time in ticks. By default there are a hundred a second, so one tick is ten milliseconds, and five hundred milliseconds is fifty ticks." | `CONFIG_FREERTOS_HZ = 100` → 1 tick = 10 ms; `500 × 100 ÷ 1000 = 50`; 50 ticks sweep in a real half second |
| y3 "The conversion rounds down. Ask for five milliseconds and you get zero ticks, and a delay of zero doesn't wait at all." | `5 × 100 ÷ 1000 = 0.5 → 0`; `vTaskDelay(0)` — "a delay time of zero just forces a reschedule" (tasks.c) |
| y4 "While your task waits, it's blocked. The CPU is free for other work, and the pin keeps its level. Nothing is holding it high. It's a bit in a register." | task lane (blocked) · CPU free · pin trace · GPIO_OUT bit 2 = 1 |
| y5 "Take the delays out, and the task watchdog complains after five seconds, because your loop never lets the idle task run." | delays struck; 5 s timer; `E (…) task_wdt: Task watchdog got triggered…` `IDLE0 (CPU 0)` |
| y6 "And the pin flips far too fast to see. The LED just looks dimmer. We'll come back to that." | scope blurs; LED dims |

## 10 · Under the hood *(cut)*

| VO | Visual |
|---|---|
| i1 "So what does gpio_set_level really do? Let's follow it down." | `main.c`: `gpio_set_level(LED, 1);` |
| i2 "In the ESP-IDF driver, it checks that the pin can be an output, and passes it down to the hardware layer." | `gpio.c` `gpio_set_level` (real) |
| i3 "And at the bottom, it's one line. High writes a one to bit two of the set register. Low writes it to the clear register." | `gpio_ll.h`: `hw->out_w1ts = 1 << gpio_num;` / `out_w1tc` |
| i4 "Write-one-to-set means only your pin's bit changes. Every other pin stays exactly as it was." | W1TS @ 0x3FF44008 → GPIO_OUT bit 2 flips; TRM quote |
| i5 "gpio_set_direction, underneath, is a few writes like this one: route the plain GPIO output to the pin, and set its bit in the output-enable register." | `GPIO_FUNC2_OUT_SEL_CFG_REG ← 256` · `GPIO_ENABLE_W1TS_REG ← 1 << 2` |

## 11 · Payoff

"Make it an output. Set its level. That's GPIO." — recap: `gpio_reset_pin` → a known state · `gpio_set_direction` → output driver on · `gpio_set_level` → the pin holds it · returns ESP_OK · `vTaskDelay(pdMS_TO_TICKS(ms))` → ticks, CPU free · HIGH or LOW → nothing in between → next: PWM.

Scenes 2, 3 and 9 (answer, circuit, current) are unchanged from v1.
