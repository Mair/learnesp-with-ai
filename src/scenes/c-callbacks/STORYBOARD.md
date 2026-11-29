# C primer: callbacks — storyboard v1 (as built)

> **Built 29 Nov 2026** on the MacBook (started by one agent, cut off by a rate limit after the
> scenes and the first voicing; finished by a second agent: re-voiced lines, layout fixes, sound,
> render, transcript check). Voiced in `chatterbox:mair`, rendered to
> `out/2-core-skills/3-c-callbacks.mp4`. The tables below are the script as built (`text`; the
> clone reads `say` where given) and what each view shows; times come from the generated block in
> `timeline.ts`.

> **Decision (29 Nov 2026, parent): the long press fires when `held` reaches 1000 (1 s), while the
> button is still down**, not at 1500 ms and not on release as first written in
> `/tmp/briefs-core/BUTTON_HELPER_API.md`. The components video uses the same code (`CODE_BTN`,
> `lab/helper/components/button_helper/button_helper.c`), so the two videos agree; the API note is
> being updated to match. This video never mentions the `espressif/button` component or its 1500 ms
> default.

> Re-voiced after the transcript of the first plan (per-clip Whisper, medium.en): c4 ("app main
> hands" heard "at mine hand"; then "App main, at the bottom" heard "At main" → "The app_main
> function, at the bottom, hands …"), g1 ("a struct in app main" heard "are struct and app-mined" →
> "Those live in led, a struct inside app_main"), g3 (the clone broke "watch button" into "Watch,
> but never looks inside" → "And watch_button never looks inside").

- Slug `c-callbacks`, composition `CCallbacks`, `NUMBER = 3`, `SECTION = '2-core-skills'`, output
  `out/2-core-skills/3-c-callbacks.mp4`, stems `out/2-core-skills/3-c-callbacks-stems/`.
- Module 2 (Core skills), video 3, after `c-pointers-structs` (video 2: address, `&`, pointer, `*`,
  struct, field, `->`, `const`, NULL, `count_press(int *count)`). Next up: "Components and the
  registry".
- **Delivers the intro's map card** (core-skills-intro m6): "a callback is a function of yours …
  that you hand over, so other code can run it when something happens, like a long press" — a5 says
  "A callback is a function of yours that you hand over, so other code can run it when something
  happens", the event is the long press, and the hand-over picture (an amber card `your function ·
  blinks the LED` flying into the slot of `other code · the button code`, a ring filling, `▶ runs:
  blinks the LED`) is the intro's.
- **The problem arc** (`SCRIPT.md`): the want on the Basic GPIO bench (a short press switches the
  LED, a long press blinks it; the code that tells them apart in a function of its own,
  `watch_button`, written once) → the obvious first try, run for real in QEMU (lab v1: the LED lines
  inside `watch_button`) with ✓ (it works) and ✗ (a copy of the button code per program; code
  someone else wrote can't take your lines) → the question → the answer (a garage that calls you
  back → the intro's picture → "callback") → the program with callbacks, both sides (your code left,
  the button code right) → the call pulled out (Explainer: four cards) → a name without brackets is
  an address → the call and the return, both ends at once → the same log line for line (lab v0) →
  the typedef read in plain words → `void *arg` (your data, handed back; `led_t *led = arg;`; the
  same button code with a counter, lab v2) → one real ESP-IDF API that takes a callback with no
  interrupts, tasks or timers (`esp_register_shutdown_handler`, lab v3) → three mistakes (brackets:
  lab v4 build error; a wrong signature: lab v5 build error; a callback that blocks: lab v6, a lost
  press) → "That's a callback."
- **Real-world example, with a picture before the code:** a garage fixing your car (you leave your
  number; it calls you back when the car is ready; what you do next is not its business). The phone
  number comes back for the address: "like a phone number that hasn't been dialled yet".
- **Words defined on first use, each with a picture or a label:** `held` (how long the button is
  down, a live counter and bar), callback (hero word + definition), a function's name on its own =
  its address (flash re-said as "where your program is stored", from gpio-input), "runs right now"
  vs "its address", `typedef` ("gives a type a name", beside `gpio_config_t` from the pointers
  video), `press_cb_t` read from the name outwards ("a pointer to a function that takes one void
  pointer and returns nothing"), `cb` = callback, `_t` = a type, void pointer ("an address with no
  type attached: it can point at anything"), cast (one line, a note), `gpio_num_t` (caption:
  "ESP-IDF's type for a pin"), `esp_restart()` ("restarts the chip"), `SW_CPU_RESET` ("restarted by
  software: your esp_restart()"). One word per idea: **callback**, **the button code**
  (= `watch_button`), **your code**, **address**, **hand over**.
- Every log line, address and build error on screen is from a run of `lab/` (FACTS.md). QEMU has no
  button: the runs use a script of presses (lab `sim_level()`), labelled `presses simulated`; the
  LED drawn beside them follows the log. Addresses are labelled `addresses from a QEMU run`.
- Not on screen (teach driving, not the engine): how C calls through a pointer, the panic handler,
  `esp_restart`'s source, the `ESP_ERROR_CHECK` macro note under the brackets error.
- Not used (course order): interrupts, FreeRTOS tasks / queues / timers, `for`, globals, `static`
  variables (the TAG line from the logging video is the one `static`). Nothing about later modules;
  the ISR / timer / event APIs that also take `void *` stay in FACTS.md, unnamed on screen.

| # | Scene | Job |
|---|---|---|
| 1 | problem | the want; `watch_button` written once; first try (LED lines inside); `held`; run (v1) ✓; the catch ✗✗; the question |
| 2 | answer | a garage calls you back → your function handed to the button code → "callback" |
| 3 | program | both sides: the button code calls `on_long_press` / `on_press`; your `toggle` and `blink`; `app_main` hands them over with `&led` |
| 4 | call | `watch_button(BUTTON, toggle, blink, &led)`: four cards; a name is an address (flash, 0x400d6048); brackets or not; the call and the return; the same log (v0) |
| 5 | type | `typedef void (*press_cb_t)(void *arg);` read from the name outwards; typedef; cb, _t; every function must match |
| 6 | arg | what toggle needs (led, 0x3ffb4810); void pointer; handed back on every call; `led_t *led = arg;`; a counter program with the same button code (v2) |
| 7 | espidf | `esp_register_shutdown_handler(say_goodbye)`: what it does; its type in esp_system.h; the program; the run (v3: goodbye → SW_CPU_RESET); room for 5, not twice; not after a crash |
| 8 | mistakes | brackets (invalid use of void expression) · wrong signature (incompatible pointer type) · a callback that blocks (a lost press, v6) |
| 9 | payoff | "That's a callback." + recap rows → Next up: Components and the registry |

## problem (kicker `C primer · callbacks`) · 0:00.0–1:13.6

| at | VO | Visual |
|---|---|---|
| 0:00.8 | p1 "Let's say you want the button from Basic GPIO to do two things: a short press switches the LED on or off, and a long press makes it blink." <br>*say:* "Let's say you want the button from Basic G P I O to do two things. A short press switches the LED on or off, and a long press makes it blink." | code panel `main.c · the top`: `#define LED    GPIO_NUM_2`, `#define BUTTON GPIO_NUM_18`, the TAG line (marked `← the LED`, `← the button` on "short"); view `let's say you want…`: the button (GPIO 18) and the LED (GPIO 2); on "short" a short press, the LED comes on, `short press → LED on / off`; on "long" a long press, a ring fills round the button (amber → green at 1 s), the LED blinks, `long press → a blink` |
| 0:10.7 | p2 "And you want the code that tells a short press from a long one in a function of its own, called watch_button, so that you only write it once." <br>*say:* "And you want the code that tells a short press from a long one in a function of its own, called watch button, so that you only write it once." | on "function" the code panel fades in with watch_button's timing lines (the LED lines still hidden) and a card `watch_button()` · a function of its own: tells a short press from a long one; on "once" ✓ `written once` |
| 0:19.6 | p3 "The obvious first try is to put your LED lines straight into watch_button. On a long press, it blinks the LED, and on a short press, it switches it." <br>*say:* "The obvious first try is to put your LED lines straight into watch button. On a long press, it blinks the LED, and on a short press, it switches it." | on "lines" the LED lines type into watch_button; on "long" the four long-press lines are marked amber `← your LED code`, on "short" the three short-press lines |
| 0:28.9 | p4 "Its loop adds ten to a variable called held every ten milliseconds, so held is how long the button has been down. When held reaches a thousand, which is one second, that's a long press." | view `held: how long the button is down` (the button alone, no LED): `held =` counting up live in tens, a bar from 0 to `1000 ms = 1 s`; on "adds" a press of 0.6 s (held reaches 600) and on release `let go under 1000 → a short press` (amber) stays up; a second press reaches 1000 on "thousand" (the ring and the bar turn green) and `held reaches 1000 → a long press` (green) joins it; code marks `+10 every 10 ms` on `held = held + 10;` and `1000 = 1 s` on `if (held == 1000)` |
| 0:40.5 | p5 "Let's run it, and press the button a few times." | view `the first try · run` (presses simulated): the button and LED, the monitor; four presses paced to the voice, each real line (lab v1) on its press: `I (2728) button: short press: LED 1` · `I (3678) … LED 0` · `I (5518) button: long press: blink` · `I (6728) … LED 1`; the line that ran lights in the code |
| 0:48.1 | p6 "It works: the short presses switch the LED, and the long press blinks it." | ✓ `it works: short presses switch the LED, the long press blinks it` |
| 0:53.5 | p7 "But now the button code is full of your LED code. A program that wants a long press to do something else needs its own copy of watch_button, with different lines inside." <br>*say:* "But now, the button code is full of your LED code. A program that wants a long press to do something else needs its own copy of watch button, with different lines inside." | view `the catch`: three code thumbnails (grey rows = the button code, coloured rows = one program's lines): `watch_button` · this program · your LED lines; on "copy" `watch_button (a copy)` · a program that counts · different lines; ✗ `a copy of the button code for every program` on "different" |
| 1:03.1 | p8 "And if someone else wrote the button code, you can't put your lines in it at all." | on "someone" a third thumbnail `watch_button` · written by someone else; on "can't" a padlock over it, ✗ `code someone else wrote: you can't put your lines in it` |
| 1:07.7 | p9 "So how can the button code run your code, without your code inside it?" | a big amber `?` and `how can the button code run your code, without your code inside it?` |

## answer (kicker `The answer · a callback`) · 1:13.6–1:52.1

| at | VO | Visual |
|---|---|---|
| 1:14.4 | a1 "Think of a garage fixing your car. You leave your phone number, and ask them to call you back when the car is ready." | wide view `think of a garage`: you (amber person, a phone) on the left, the garage (a car inside) on the right; on "number" a slip `your number: 555 0142` flies to the garage; on "back" `"call me back when it's ready"`; the job bar starts filling |
| 1:20.7 | a2 "The garage doesn't need to know what you'll do next. When the car is ready, it just calls the number." | on "know" `what you do next: not the garage's business` under the garage; the bar fills to "ready" (the car turns green, `✓ the car is ready`); on "calls" a green line arcs from the garage's phone, over the roof, to yours, `it calls the number`; your phone rings |
| 1:26.8 | a3 "Code can work the same way. You keep your LED lines in a function of your own, and hand that function over to the button code." | view `the same idea, in code`: the garage, small, on the left, with its mapping lighting on the words (you → your function · the garage → the button code · the car is ready → a long press); right: the Core skills intro's picture, an amber card `your function · blinks the LED` that flies on "hand" into the dashed slot of `other code · the button code` |
| 1:34.3 | a4 "When a long press happens, the button code runs your function, and then it carries on watching the button." | on "happens" the button in the box is held and a ring fills; on "runs" the card lights `▶ runs: blinks the LED` and the LED blinks; on "carries" `↻ then carries on watching the button` |
| 1:40.6 | a5 "That's called a callback, because the other code calls you back. A callback is a function of yours that you hand over, so other code can run it when something happens." <br>*say:* "That's called a callback, because the other code calls you back. A callback is a function of yours, that you hand over, so other code can run it when something happens." | **callback** (hero gradient) on "callback"; `the other code calls you back` on "back"; `callback = a function of yours, handed over, so other code can run it when something happens` on "function" |

## program (kicker `The program with callbacks`) · 1:52.1–2:33.4

| at | VO | Visual |
|---|---|---|
| 1:52.7 | c1 "Here's the program with callbacks. On the right, the button code has lost your LED lines. Where they were, it now calls on_long_press, and on_press." <br>*say:* "Here's the program with callbacks. On the right, the button code has lost your LED lines. Where they were, it now calls on long press, and on press." | two panels: right `main.c · the button code` shows the first try with its LED lines marked; on "lost" the LED lines turn red, struck, `← gone`; on "calls" the panel becomes the version with callbacks, `on_long_press(arg);` and `on_press(arg);` marked green `← calls what it was handed` |
| 2:02.3 | c2 "Those two are new arguments of watch_button: they're the functions it has been handed. There's a third new one, called arg." <br>*say:* "Those two are new arguments of watch button. They're the functions it has been handed. There's a third new one, called arg." | on "arguments" the signature lines are marked and `on_press`, `on_long_press` turn amber; on "third" `← and arg` |
| 2:10.4 | c3 "On the left is your code. The LED lines live in two functions of your own: toggle, for a short press, and blink, for a long one." | left panel `main.c · your code` fades in (led_t dimmed): toggle marked `← a short press` on "toggle", blink `← a long press` on "blink" |
| 2:20.9 | c4 "The app_main function, at the bottom, hands toggle and blink to watch_button, together with the address of led, which holds the LED's pin and whether it's on." <br>*say:* "The app main function, at the bottom, hands toggle and blink to watch button, together with the address of LED, which holds the LED's pin, and whether it's on." | on "bottom" app_main; on "hands" `watch_button(BUTTON, toggle, blink, &led);` with `toggle, blink, &led` amber, `← hands them over`, and the right panel's signature labels `← toggle`, `← blink, &led`; on "address" `led_t led = {…}` marked cyan, on "holds" the led_t struct marked `← the LED's pin, and on or off` |

## call (kicker `Handing over a function · watch_button(…)`) · 2:33.4–3:33.7

| at | VO | Visual |
|---|---|---|
| 2:34.0 | k1 "Let's look at that call. It hands watch_button four things: the button's pin, toggle for a short press, blink for a long press, and the address of led." <br>*say:* "Let's look at that call. It hands watch button four things: the button's pin, toggle for a short press, blink for a long press, and the address of LED." | Explainer: `watch_button(BUTTON, toggle, blink, &led);` runs on "call"; four cards on their words: PIN `GPIO_NUM_18` which button (pink) · ON_PRESS `toggle` runs on a short press · ON_LONG_PRESS `blink` runs on a long press (amber) · ARG `&led` your data (cyan) |
| 2:45.6 | k2 "Notice that toggle and blink have no brackets after them. In C, a function's name on its own is its address." | view `a name without brackets`: the call with `toggle`, `blink` amber, `← no brackets`; `toggle = a function's name on its own = its address` on "name" |
| 2:52.9 | k3 "Like a variable, a function lives in memory. Its instructions are stored in flash, with the rest of your program, and the name toggle stands for where they start." | on "memory" a strip `flash · where your program is stored`: `toggle's instructions · 40 bytes` then `blink's instructions …`; on "start" their addresses `0x400d6048`, `0x400d6070` and an arrow: `toggle = 0x400d6048 · where its instructions start` (lab v7; `addresses from a QEMU run`) |
| 3:02.0 | k4 "With brackets, toggle runs right now. Without them, you're handing over its address, like a phone number that hasn't been dialled yet." | view `with brackets, or without`: `toggle(&led);` → a phone ringing, `▶ runs right now · a number dialled` (on "runs"); `toggle` → a slip `0x400d6048`, `its address · a number, not dialled yet` (on "Without" / "phone") |
| 3:10.3 | k5 "watch_button keeps the two addresses. When you let go after a short press, it calls on_press, which runs toggle. When toggle returns, watch_button carries on with its loop." <br>*say:* "Watch button keeps the two addresses. When you let go after a short press, it calls on press, which runs toggle. When toggle returns, watch button carries on with its loop." | view `the call, and the return`, both sides at once: left `the button code · watch_button` with `on_press = 0x400d6048 (toggle)` and `on_long_press = 0x400d6070 (blink)` (on "keeps"); a short press and release on "go"; on "calls" `on_press(arg);` and a green arrow draws to `your code`'s `toggle(arg)`, a dot travels along it; on "runs" toggle lights `▶ runs: LED on` and the LED lights; on "returns" a white arrow back, `returns`; on "carries" `↻ carries on with its loop` |
| 3:22.6 | k6 "Same presses as before, and the log is the same, line for line. But this time, the button code doesn't contain a single line about your LED." | view `run` (presses simulated): the same four presses, the real lines of lab v0 (`I (2748) button: short press: LED 1` · `I (3698) … LED 0` · `I (5538) button: long press: blink` · `I (6748) … LED 1`); ✓ `the same log as the first try, line for line`; ✓ `the button code doesn't contain a single line about your LED` on "single" |

## type (kicker `The kind of function · typedef`) · 3:33.7–4:14.6

| at | VO | Visual |
|---|---|---|
| 3:34.3 | t1 "watch_button also has to say what kind of function it can call. That's what the typedef line at the top of the button code does." <br>*say:* "Watch button also has to say what kind of function it can call. That's what the type def line, at the top of the button code, does." | Explainer: `typedef void (*press_cb_t)(void *arg);` runs on "line"; view `the top of the button code`: its first four lines, `press_cb_t` amber, `← says what kind of function`; `on_press and on_long_press are both a press_cb_t` |
| 3:43.0 | t2 "Read it from the name outwards: press_cb_t is a pointer to a function. The function takes one argument, a void pointer called arg, and it returns nothing." <br>*say:* "Read it from the name outwards. Press C B T is a pointer to a function. The function takes one argument, a void pointer called arg, and it returns nothing." | cards on their words: NAME `press_cb_t` a pointer to a function (amber) · TAKES `void *arg` one void pointer (cyan) · RETURNS `void` nothing (green-labelled); view `read it from the name outwards`: the line at 60 px, each piece underlined on its word, and the sentence building under it: ¹press_cb_t ²is a pointer ³to a function ⁴that takes one void pointer, arg, ⁵and returns nothing |
| 3:53.9 | t3 "typedef gives that type a name, the way gpio_config_t names a struct. The cb in the name is short for callback, and the t means it's a type." <br>*say:* "Type def gives that type a name, the way G P I O config T names a struct. The C B in the name is short for callback, and the T means it's a type." | view `typedef: a name for a type`: `typedef = gives a type a name` on "gives"; `typedef struct { … } gpio_config_t;` `← from the pointers video` on "config", and the press_cb_t line under it; `press_cb_t` with `_cb` amber on "callback" (`cb = callback`) and `_t` cyan on "type" (`_t = a type`) |
| 4:05.2 | t4 "Every function you hand over has to match it: it returns nothing, and takes one void pointer. toggle and blink both do." <br>*say:* "Every function you hand over has to match it. It returns nothing, and takes one void pointer. Toggle and blink both do." | view `every function you hand over must match`: three rows in columns RETURNS / name / TAKES: `void (*press_cb_t) (void *arg)` · `void toggle (void *arg)` ✓ · `void blink (void *arg)` ✓; the returns column lights on "nothing", the takes column on "void" |

## arg (kicker `Your data · void *arg`) · 4:14.6–5:34.4

| at | VO | Visual |
|---|---|---|
| 4:15.5 | g1 "So what is arg for? toggle needs to know which pin the LED is on, and whether it's on right now. Those live in led, a struct inside app_main." <br>*say:* "So what is arg for? Toggle needs to know which pin the LED is on, and whether it's on right now. Those live in LED: a struct, inside app main." | Split: code `main.c · your code`; view `what toggle needs` (address from a QEMU run): `toggle(arg)` · switches the LED; `which pin?` on "pin", `on or off right now?` on "whether"; led's box in app_main: `0x3ffb4810`, `led · a led_t`, `.pin = GPIO_NUM_2`, `.on = 0 (off)`; on "struct" its frame lights and the code marks `led_t led = {…}` `← led, in app_main` |
| 4:26.7 | g2 "But watch_button was written once, for any program, so it can't know what a led_t is. Instead, it takes your data as a void pointer, which is an address with no type attached." <br>*say:* "But watch button was written once, for any program, so it can't know what an LED T is. Instead, it takes your data as a void pointer, which is an address with no type attached." | view `a void pointer`: `watch_button` · written once, for any program; `✗ led_t? it can't know it` on "know"; `void *arg` big on "void"; on "type" a slip `0x3ffb4810`, `an address · type: none attached`, and `void pointer = an address with no type attached: it can point at anything` |
| 4:37.9 | g3 "And watch_button never looks inside. It keeps the address, and hands it back to your function every time it calls it." <br>*say:* "And watch button never looks inside. It keeps the address, and hands it back to your function, every time it calls it." | view `handed back on every call`: `app_main · &led`; on "keeps" the slip `0x3ffb4810` flies into `watch_button`'s `arg =` box; `never looks inside` on "looks"; on "back" a copy flies into `toggle(arg)`, on "every" another into `blink(arg)`; `the same address, handed back on every call` |
| 4:45.6 | g4 "Inside toggle, the first line turns arg back into a pointer to your struct: led_t star led equals arg. From then on, led arrow on is the LED's state, as in the pointers video." <br>*say:* "Inside toggle, the first line turns arg back into a pointer to your struct. LED T, star, LED, equals arg. From then on, LED arrow on is the LED's state, as in the pointers video." | view `turned back into your pointer`: `led_t *led = arg;` big; `arg = a void pointer: 0x3ffb4810, no type` on "first"; `led_t *led = the same address, as a pointer to your led_t` on "struct", an arrow from `led` (in toggle) to led's box; on "arrow" `.on` lights, `led->on = the LED's state`, `-> reaches a field through a pointer, as in the pointers video`; on "state" two lines: `you'll also see it written (led_t *)arg:` / `the type in brackets, a cast · it does the same`; the code marks `led_t *led = arg;` (`← arg → your struct`) and `led->on = 1 - led->on;` (`← led->on`) |
| 5:00.8 | g5 "A void pointer can point at anything, so another program can use the same watch_button with a counter. A short press counts, and a long press resets the count to zero." <br>*say:* "A void pointer can point at anything. So another program can use the same watch button with a counter. A short press counts, and a long press resets the count to zero." | on "counter" the code panel becomes `main.c · another program, the same button code`: count_press, reset_count and `watch_button(BUTTON, count_press, reset_count, &presses);` (the call marked, no label: the panel's label says it); `← a short press` on "counts", `← a long press` on "resets"; view `another program · run` opens (the button, `presses 0`, an empty monitor) |
| 5:11.7 | g6 "Here, arg is the address of presses, an int. Run it, and the log counts the presses, and after the long press it starts again from zero." | `arg = &presses · the address of an int` on "presses" (code marks `int *count = arg;` `← arg → an int pointer`); on "Run" four presses, `presses` counting 1, 2, 0, 1, and the real lines of lab v2: `I (2713) button: presses: 1` · `I (3663) button: presses: 2` · `I (5503) button: long press: count reset` · `I (6713) button: presses: 1` |
| 5:22.0 | g7 "watch_button itself didn't change at all. That's why ESP-IDF calls that take a callback often take a void pointer as well: it carries your data to your function." <br>*say:* "Watch button itself didn't change, at all. That's why ESP-IDF calls that take a callback often take a void pointer as well. It carries your data to your function." | view `the button code didn't change`: `the LED program · toggle, blink, &led` and `the counter program · count_press, reset_count, &presses`, both arrows into one `watch_button · the same lines, for both`; ✓ `watch_button didn't change at all`; `ESP-IDF calls that take a callback often take a void * as well` on "ESP"; `it carries your data to your function` on "carries" |

## espidf (kicker `ESP-IDF calls you back too · esp_register_shutdown_handler`) · 5:34.4–6:38.2

| at | VO | Visual |
|---|---|---|
| 5:35.0 | e1 "ESP-IDF takes callbacks too. One of the simplest is esp_register_shutdown_handler. You hand it a function, and ESP-IDF runs it just before the chip restarts." <br>*say:* "ESP-IDF takes callbacks too. One of the simplest is E S P register shutdown handler. You hand it a function, and ESP-IDF runs it just before the chip restarts." | Explainer `ESP_ERROR_CHECK(esp_register_shutdown_handler(say_goodbye));` (40 px) runs on "shutdown"; card HANDLER `say_goodbye` · runs just before the chip restarts (on "function"); view `what it does`: `your code calls esp_restart()` → `ESP-IDF runs say_goodbye` (on "runs") → `then the chip restarts` (on "restarts") |
| 5:46.7 | e2 "Its type is in esp_system.h, and it reads like yours: shutdown_handler_t is a pointer to a function that takes nothing, and returns nothing." <br>*say:* "Its type is in E S P system dot H, and it reads like yours. Shutdown handler T is a pointer to a function that takes nothing, and returns nothing." | view `its type · esp_system.h` (ESP-IDF v6.0.2): `typedef void (*shutdown_handler_t)(void);` `← ESP-IDF's, in esp_system.h`; `typedef void (*press_cb_t)(void *arg);` `← yours` on "reads"; `(void) = takes nothing` on "nothing", `void in front = returns nothing` on "returns"; then `void say_goodbye(void)` ✓ matches |
| 5:56.7 | e3 "So say_goodbye takes no arguments. Here, it just logs one last line. app_main hands it over, waits three seconds, and then calls esp_restart, which restarts the chip." <br>*say:* "So say goodbye takes no arguments. Here, it just logs one last line. App main hands it over, waits three seconds, and then calls E S P restart, which restarts the chip." | view `a program that uses it`: the program (lab v3), each line lit on its words: `void say_goodbye(void)` (on "arguments"), `ESP_LOGI(TAG, "goodbye");` (on "logs"), the register line (on "hands"), `vTaskDelay(pdMS_TO_TICKS(3000));` (on "waits"), `esp_restart();` (on "restart") |
| 6:09.3 | e4 "Run it, and esp_restart runs say_goodbye first. You see goodbye, and then the chip starts up again." <br>*say:* "Run it, and E S P restart runs say goodbye first. You see goodbye, and then the chip starts up again." | view `run` (real time · recorded in QEMU): `I (1544) button: restarting in 3 s`, 3 s later `I (4544) button: goodbye` (`← say_goodbye ran`), `ets Jul 29 2019 12:21:46`, `rst:0xc (SW_CPU_RESET),boot:0x12 (SPI_FAST_FLASH_BOOT)` (`SW_CPU_RESET · restarted by software: your esp_restart()`), then `… the chip starts again, and the program runs from the top` |
| 6:16.1 | e5 "It returns an esp_err_t, so you wrap it in ESP_ERROR_CHECK. ESP-IDF has room for five of these functions, and it won't take the same one twice." <br>*say:* "It returns an E S P error T, so you wrap it in E S P error check. ESP-IDF has room for five of these functions, and it won't take the same one twice." | view `what to know`: `it returns an esp_err_t → ESP_ERROR_CHECK checks it`; on "five" five places, `say_goodbye` in the first, `empty` ×4 (`ESP-IDF's list of these functions: room for 5`); on "twice" `ESP_OK · handed over` / `ESP_ERR_INVALID_STATE · the same function, a second time` / `ESP_ERR_NO_MEM · all five places taken` |
| 6:27.4 | e6 "And ESP-IDF only runs them when your code calls esp_restart. After a crash, the chip restarts without them." <br>*say:* "And ESP-IDF only runs them when your code calls E S P restart. After a crash, the chip restarts without them." | the list fades out on "only" as ✓ `your code calls esp_restart() → say_goodbye runs first` takes its place; ✗ `a crash → the chip restarts without running them` on "crash" |

## mistakes (kicker `Three mistakes people make`) · 6:38.2–7:44.1

| at | VO | Visual |
|---|---|---|
| 6:39.0 | m1 "Here are three mistakes people make with callbacks. The first is adding brackets. say_goodbye with brackets calls the function right there, and hands over what it returns, which is nothing." <br>*say:* "Here are three mistakes people make with callbacks. The first is adding brackets. Say goodbye with brackets calls the function right there, and hands over what it returns, which is nothing." | Split: code `main.c · mistake 1 of 3` (the shutdown program); on "brackets" the register line becomes `…(say_goodbye()));`, all red; view `mistake 1 · brackets`: `say_goodbye()` (red) `→ runs right there`; on "nothing" `→ hands over what it returns: void, nothing` |
| 6:50.0 | m1b "So the build stops: invalid use of void expression. Take the brackets off, and you hand over the function itself." | on "stops" the real build output (lab v4): `main.c: In function 'app_main':` / `error: invalid use of void expression` / the line / the squiggle; on "off" the code line turns green without brackets, and the view shows `esp_register_shutdown_handler(say_goodbye)` in green; ✓ `no brackets: you hand over the function itself` on "itself" |
| 6:57.6 | m2 "The second is a function that doesn't match the type. Say toggle takes a pointer to a led_t, instead of a void pointer." <br>*say:* "The second is a function that doesn't match the type. Let's say toggle takes a pointer to an LED T, instead of a void pointer." | code `main.c · mistake 2 of 3`: `void toggle(led_t *led)` … and `// in app_main` `watch_button(BUTTON, toggle, blink, &led);`; view: `typedef void (*press_cb_t)(void *arg);` over `void toggle(led_t *led)` ✗ (on "takes", the line red `← doesn't match`), `takes a led_t pointer, not a void pointer` |
| 7:05.5 | m2b "The build stops at the call to watch_button: incompatible pointer type. The fix is to take a void pointer, and turn it back inside, as before." <br>*say:* "The build stops at the call to watch button: incompatible pointer type. The fix is to take a void pointer, and turn it back inside, as before." | on "stops" the real build output (lab v5): `error: passing argument 2 of 'watch_button' from incompatible pointer type` / the call with a caret under toggle / `void (*)(led_t *)` / `note: expected 'press_cb_t' {aka 'void (*)(void *)'}` / `but argument is of type 'void (*)(led_t *)'`; code mark `← the build stops here`; on "fix" the code becomes `void toggle(void *arg)` + `led_t *led = arg;` in green (`← matches`), and the view shows `void toggle(void *arg)` ✓ · `then turn it back inside: led_t *led = arg;` |
| 7:15.2 | m3 "The third one builds without a complaint. Make blink's delay five seconds, instead of a fifth of a second, and press the button during the delay." | code `main.c · mistake 3 of 3`: blink with `vTaskDelay(pdMS_TO_TICKS(5000));`, `5000` amber on "five" (`← 5 s, not 0.2 s`); view `mistake 3 · a callback that blocks` (presses simulated): from 1 s after "press" the run of lab v6: two short presses, the long press fires (`inside blink: waiting 5000 ms`, a bar filling for 5 s, the delay line live in the code, `the button code can't read the button meanwhile`) |
| 7:28.0 | m3b "Nothing happens. The button code is stuck inside blink, so it can't look at the button, and that press is lost." | 1.8 s into the wait a press: no line; `✗ this press is lost` appears under the wait bar; ✗ `stuck inside blink: the press during the wait is lost` on "lost"; after the bar (`blink returned`) the next press prints `I (11734) button: short press: LED 1` (real: the lost press would have printed between 5524 and 11734) |
| 7:35.6 | m3c "So keep a callback short. Do the quick part, and return, so the code that called you can carry on." | ✓ `keep a callback short: do the quick part, and return` on "short" |

## payoff (kicker `none: a hero line`) · 7:44.1–8:03.5

| at | VO | Visual |
|---|---|---|
| 7:44.7 | x1 "So: a function's name is its address, you hand it over, and the other code calls it back when something happens, with your data in arg. That's a callback." <br>*say:* "So, a function's name is its address. You hand it over, and the other code calls it back when something happens, with your data in arg. That's a callback." | the four parts land on their words: `a name is an address,` · `you hand it over,` · `it calls you back,` · `arg carries your data.`; **That's a callback.** (hero gradient); recap rows: `watch_button(BUTTON, toggle, blink, &led);` → hand over your functions: no brackets · `typedef void (*press_cb_t)(void *arg);` → the kind of function it calls · `led_t *led = arg;` → your data, handed back · `esp_register_shutdown_handler(say_goodbye);` → ESP-IDF calls you back too |
| 7:55.7 | x2 "Next up: Components and the registry." <br>*say:* "Next up: Components, and the registry." | `Next up: Components and the registry` |


Total 8:03.5 (483.5 s).
