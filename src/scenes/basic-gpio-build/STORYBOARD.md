# basic-gpio-build: storyboard (v1, plan for the take)

Slug `basic-gpio-build` · composition `BasicGPIOBuild` · `NUMBER = 3` · section `1-basic-gpio` ·
render `out/1-basic-gpio/3-basic-gpio-build.mp4`, stems `out/1-basic-gpio/3-basic-gpio-build-stems/` ·
voice `chatterbox:mair` (Pi voiced "Pie", as `install-pi`'s `voiced()`).
Module 1's **Build** part (`AGENTS.md`, "Course order"): after the theory (`basic-gpio-intro`,
`gpio`, `gpio-input`), a VS Code recording of Pi writing a demo app that uses exactly that theory,
built, flashed and run on the real board, with bench-camera shots of the LED. Next up: Core
skills (module 2's intro, no slug yet).

**Status:** planned on a Mac (no Xvfb, VS Code or board). Nothing here comes from a take yet.
The take script is `capture/takes/basic-gpio-build.ts` (a draft that type-checks, with
`TODO(linux)` on every step it could not prove). The expected program is in `lab/` and builds.
No timeline or scenes yet: they need `take.json`. **Narrate the take you get**: every VO line
that describes Pi's code or output below is written against `lab/` and must be re-checked
against `take.json` (`mainc1`, `mainc2`, `p1-done`/`p2-done` text, `press-*`) before vo-plan.

## The demo, and why

1. **Prompt 1:** the LED on GPIO 2 lights while the button on GPIO 18 is held down. This is the
   whole of what Basic GPIO taught, in one program: an output (`gpio`), an input with a pull-up,
   polled every tick (`gpio-input`). Pi writes it into a new, empty project, so the learner sees
   an agent create code from nothing.
2. **Prompt 2:** each press switches the LED on or off, and `printf` prints `LED on` / `LED off`.
   The learner sees the agent **change existing code**. It needs nothing new: the "a press is a
   change, one then zero" test is `gpio-input`'s counting-presses scene, the 10 ms poll is its
   debouncer, `printf` is from `first-project`. Printing also puts the result on screen in VS
   Code (the monitor), not only on the bench.

**Why the prompts name the setup calls:** left alone, an agent often sets pins up with
`gpio_config` and a struct, and logs with `ESP_LOGI`; neither has been taught (`AGENTS.md`:
"use only what's been taught"). Naming `gpio_reset_pin`, `gpio_set_direction` and
`gpio_set_pull_mode` (and `printf` in prompt 2) keeps Pi's code to calls the learner can read
and check, and the VO says so: that is a real habit worth teaching ("tell the agent what you
know"). Saying "checking every 10 milliseconds is enough to debounce it" keeps Pi from adding
debounce code the course hasn't shown (`xTaskGetTickCount` timers and the like). The take
fails (re-record) if Pi's code uses anything untaught anyway (`basic-gpio-build.ts`
`UNTAUGHT`).

**"When the agent gets it wrong":** left out. No real example could be sourced here (Pi was not
run on this machine; a made-up mistake would break "narrate the take you got"). If a take shows
one naturally (e.g. Pi reaches for `ESP_LOGI` and a follow-up prompt fixes it), that is an author
decision; the default is to re-record.

## The prompts (typed to Pi, then read word for word in the VO)

**Prompt 1** (`PROMPT1`):

> Change main.c so the LED on GPIO 2 lights while the button on GPIO 18 is held down. The button
> connects the pin to ground. Set the pins up with gpio_reset_pin, gpio_set_direction and
> gpio_set_pull_mode, check the button every 10 milliseconds, and keep the code simple. Don't
> build it, I'll build and flash it myself.

**Prompt 2** (`PROMPT2`, the same Pi session):

> Now make each press of the button switch the LED on or off, instead of only while it's held.
> Checking every 10 milliseconds is enough to debounce it. Use printf to print LED on or LED off
> at each press. Don't build it.

"Don't build it, I'll build and flash it myself" is `install-pi`'s wording: the learner builds
and flashes with the status-bar icons as taught.

## What Pi may write (expected: `lab/`)

`lab/main/main_step1.c` after prompt 1 (= `gpio-input`'s demo program, line for line) and
`lab/main/main.c` after prompt 2. Both build for `esp32s3` and `esp32` (ESP-IDF v6.1, see
`FACTS.md`). Diff the take's `mainc1` / `mainc2` against them; differences in naming or layout are
fine (re-word the walk), anything in `UNTAUGHT` is a re-record. Watch for: a ternary
(`led_on ? "on" : "off"`; the VO then needs a line for it, or a re-record with "keep the code
simple" doing its job), `ESP_ERROR_CHECK` wrappers (taught in `gpio` s5: allowed, one line in
the walk), changes to `main/CMakeLists.txt` (not needed: `main` depends on every component).

## Arc

| # | Part | Job | Take |
|---|---|---|---|
| 1 | Want | "Let's say you want a button that switches a light on and off"; the two halves were the last two videos | hold `begin` (+ bench still) |
| 2 | Bench | the board: LED on GPIO 2 through 220 Ω, button on GPIO 18 to ground; the S3, same pins | bench photo/clip (placeholder) |
| 3 | Project | a new empty project, chip and port picked as in first-project; main.c is empty | `begin` → `chip-port` |
| 4 | Pi | terminal, maximize, `pi` | `term-key` → `pi-up` |
| 5 | Prompt 1 | what we ask for, then the prompt word for word | `p1-typing` → `p1-enter` |
| 6 | Pi works | Pi reads, writes main.c, summarises (sped up) | `p1-enter` → `p1-done` |
| 7 | Read it | "before you flash it, read it": each line mapped to the video that taught it | `ed1-restore-click` → `ed1-delay` |
| 8 | Run 1 | wrench, lightning | `r1-build-item` → `r1-flash-done` |
| 9 | Bench 1 | hold → on, let go → off | hold `bench1` + bench clip 1 |
| 10 | Prompt 2 | back to Pi; what changes; the prompt word for word; why printf and "enough to debounce" | `pi-tab` → `p2-enter` |
| 11 | Pi works | sped up, summary | `p2-enter` → `p2-done` |
| 12 | What changed | the loop, line by line, mapped to gpio-input's counting presses | `ed2-restore-click` → `ed2-last` |
| 13 | Run 2 | wrench (quick this time), lightning, monitor | `r2-build-item` → `mon-app` |
| 14 | Presses | each press: the LED flips (bench) and a line prints | `press-1` → `mon-presses` (+ bench clip 2) |
| 15 | Payoff | what you did; Next up: Core skills | `monitor-exit` → `end` |

## Beats

Columns: the action on screen · the take event that starts it · the event that ends it · the VO
line (`text`; `say` where the clone needs it) · camera / spotlight / callout. Pauses as in
`SCRIPT.md` (1.0 s for a new beat, 0.3–0.4 s for a follow-on line). `maxRate` only where
marked. Times come from the take; durations are estimates.

### 1 · Want (hold the first frame)

| Action | Start | End | VO | Camera / spot / callout |
|---|---|---|---|---|
| none (title over the held frame) | `BEGIN` | `begin` | i1 "Let's say you want a button that switches a light on and off: press it once, and the LED comes on. Press it again, and it goes off." | overlay: a button and an LED, the press animated on "press", the LED on/off on "comes on"/"goes off" (the explainer `parts` of `gpio-input`, or the bench still) |
| | | | i2 "You already know both halves of that. In the GPIO output video, your code switched an LED, and in the GPIO input video, it read a button." | two cards: "GPIO output · switch an LED" / "GPIO input · read a button", each lit on its words |
| | | | i3 "This time, you won't type the code yourself. You'll ask Pi to write it, read what it wrote, and then run it on the board." `say`: …ask Pie… | three step pills: ask Pi · read it · run it |

### 2 · Bench

| Action | Start | End | VO | Camera / spot / callout |
|---|---|---|---|---|
| bench still or clip (**placeholder**: the author films the board) | hold `begin` | — | b1 "Here's the board. The LED is on GPIO 2, through a two hundred and twenty ohm resistor, and the button is on GPIO 18, wired to ground, just as in those two videos." `say`: …on G P I O two… G P I O eighteen… | callouts on the LED + resistor ("GPIO 2 · 220 Ω") and the button ("GPIO 18 → GND"). If no bench footage: the explainer board drawing from `gpio-input` (`Circuit.tsx`) |
| | | | b2 "My board has an ESP32-S3, the chip from the first project video. GPIO 2 and GPIO 18 work the same way on it, so the code is exactly the same. Only where the pins sit on the board is different." `say`: …an E S P thirty-two S3… | callout "ESP32-S3 · same GPIO numbers, same code" |

### 3 · The project

| Action | Start | End | VO | Camera / spot / callout |
|---|---|---|---|---|
| VS Code, button_led open, main.c in the editor | `begin` | `chip-port` | v1 "Back in VS Code, I've made a new empty project called button_led, and picked the chip and the port, the same way as in the first project video." `say`: …V S Code… button L E D… | spot: Explorer (`begin` box) on "button_led"; then the status bar chip + port (`chip-port`) on "the chip and the port" |
| | | | v2 "Its main.c is still empty: just the include line, and an empty app_main." `say`: …main dot C… app main | zoom 2.2 on `empty` |

### 4 · Pi

| Action | Start | End | VO | Camera / spot / callout |
|---|---|---|---|---|
| Ctrl+` → terminal | `term-key` | `term` | t1 "Open a terminal with Control and backtick." | `lead: w(t1, 'Control')`; callout "Ctrl+`" (Mac: "⌃`") |
| Maximize Panel (resize cut: next beat starts at `maxed`) | `max-click` | `max-click` | t2 "Make the panel bigger with Maximize Panel, so there's room for Pi's answers." `say`: …for Pie's answers | spot `max-click` box on "Maximize" |
| type `pi`, Enter, Pi starts | `maxed` | `pi-up` | t3 "Then start Pi, as in the installing Pi video." `say`: Then start Pie, as in the installing Pie video. | `lead: w(t3, 'start')`; spot on the typed row; the end (Pi up) at 1× |

### 5 · Prompt 1

| Action | Start | End | VO | Camera / spot / callout |
|---|---|---|---|---|
| (holds `p1-typing` until the lead word) | `pi-up` | `p1-typing` | p1 "Let's ask for the first half: the LED lights while you hold the button down." | — |
| | | | p1a "I tell Pi which pins to use and how the button is wired. And I name the calls to set the pins up with, because an agent can write the same thing in many ways, and these are the ones you know." `say`: I tell Pie… | — |
| Pi's prompt typed | `p1-typing` | `p1-typed` | p1b (word for word) "Change main.c so the LED on GPIO 2 lights while the button on GPIO 18 is held down. The button connects the pin to ground. Set the pins up with gpio_reset_pin, gpio_set_direction and gpio_set_pull_mode, check the button every 10 milliseconds, and keep the code simple. Don't build it, I'll build and flash it myself." `say`: Change main dot C so the LED on G P I O two lights while the button on G P I O eighteen is held down. The button connects the pin to ground. Set the pins up with G P I O reset pin, G P I O set direction, and G P I O set pull mode. Check the button every ten milliseconds, and keep the code simple. Don't build it, I'll build and flash it myself. | `lead: w(p1b, 'Change')`; zoom on `p1-typed` rows (box known only at its end: use it from `p1-typing`); typing at 1× |
| Enter | `p1-typed` | `p1-enter` | — | — |

### 6 · Pi works (sped up)

| Action | Start | End | VO | Camera / spot / callout |
|---|---|---|---|---|
| Pi reads the project, writes main.c | `p1-enter` | `p1-done` | w1 "Pi looks at the project, and then it writes the new main.c." `say`: Pie looks… main dot C | `maxRate` 4–6; the panel at full width |
| Pi's summary | hold `p1-done` | — | w2 "When it's done, it tells you what it changed." + w3 (from the take: one line on Pi's summary, only what it really says) | zoom on the summary rows (`p1-done` box; narrow it after the take) |

### 7 · Read it (main.c in the editor)

| Action | Start | End | VO | Camera / spot / callout |
|---|---|---|---|---|
| Restore Panel, Ctrl+J (both resizes cut) | `ed1-restore-click` | `ed1-editor` | e0 "Before you flash anything, read what the agent wrote. Close the panel with Control and J, and main.c is right there, already updated." `say`: …main dot C… | `lead: w(e0, 'Close')`; callout "Ctrl+J" (Mac: "⌘J"); the cut lands on `ed1-editor` |
| spot | `ed1-defines` | | e1 "At the top, LED is a name for GPIO 2, and BUTTON a name for GPIO 18, just like in the GPIO videos." `say`: …G P I O two… G P I O eighteen… | spot `ed1-defines`; callout "gpio · gpio-input" |
| spot | `ed1-led` | | e2 "In app_main, the LED's pin is reset and made an output, exactly as in the GPIO output video." `say`: In app main… | spot `ed1-led`; callout "from: GPIO output" |
| spot | `ed1-button` | | e3 "The button's pin is reset, made an input, and given a pull-up, as in the GPIO input video." | spot `ed1-button`; callout "from: GPIO input" |
| spot | `ed1-read` | | e4 "Then, forever, gpio_get_level reads the button. With a pull-up, zero means pressed, so pressed is true while you hold it down." `say`: …G P I O get level… | spot `ed1-read`; callout "active low: 0 = pressed" |
| spot | `ed1-write` | | e5 "gpio_set_level copies that onto the LED: a one while you hold the button, and a zero when you let go." `say`: G P I O set level… | spot `ed1-write` |
| spot | `ed1-delay` | | e6 "And vTaskDelay waits ten milliseconds, one tick, before the loop reads the button again. Reading it again and again like this is polling." `say`: And V task delay waits ten milliseconds… | spot `ed1-delay`; callout "polling · every tick" |
| | | | e7 "Every line is a call you've already met, so you can check each one yourself." | zoom out to the whole function |

If Pi's code differs from `lab/main/main_step1.c`, the `hl()` marks it can't find are skipped
(the take prints `skip …`): re-word e1–e6 to the code in `take.json` `mainc1`.

### 8 · Run 1

| Action | Start | End | VO | Camera / spot / callout |
|---|---|---|---|---|
| wrench | `r1-build-item` | `r1-build-click` | r1 "Now build it with the wrench icon." | spot on the icon; `lead: land('wrench', …, r1-build-click)` (GOTCHAS: click beats at 1×) |
| the first build (all of ESP-IDF) | `r1-build-click` | `r1-build-done` | r1b "The first build of a new project builds all of ESP-IDF as well, so it takes about a minute." (re-check the time: `r1-build-click` → `r1-build-done`) | `maxRate` 8–15; panel; toast spot at the end |
| lightning (+ the UART question if it comes: "choose UART, as in the first project video") | `r1-flash-item` | `r1-flash-done` | r2 "Then flash it with the lightning icon." | spot on the icon, then the "Flash Done" toast |

### 9 · Bench 1 (hold `bench1`, bench clip over or beside it)

| Action | Start | End | VO | Camera / spot / callout |
|---|---|---|---|---|
| bench clip 1 (**placeholder**): hold the button, let go, twice | `bench1` | — | h1 "Hold the button down, and the LED lights. Let go, and it goes dark." | full-frame bench clip, or picture-in-picture over the held frame |
| | | | h2 "That's the first half working, and Pi wrote every line of it." | — |

### 10 · Prompt 2

| Action | Start | End | VO | Camera / spot / callout |
|---|---|---|---|---|
| click Pi's terminal in the panel's terminal list | `pi-tab` | `pi-tab-click` | q0 "Now for the second half: each press should switch the LED on or off. Click Pi's terminal on the right of the panel." `say`: …Click Pie's terminal… (name it as the take shows it: TODO(linux)) | spot `pi-tab`; `lead: w(q0, 'Click')` |
| Maximize Panel (resize cut) | `max2-click` | `maxed2` | q1 "It's the same conversation, so you only have to say what should change. Here's what I ask for." | spot `max2-click` |
| Pi's prompt typed | `p2-typing` | `p2-typed` | q1b (word for word) "Now make each press of the button switch the LED on or off, instead of only while it's held. Checking every 10 milliseconds is enough to debounce it. Use printf to print LED on or LED off at each press. Don't build it." `say`: …Checking every ten milliseconds is enough to de-bounce it. Use print F to print, LED on, or LED off, at each press. Don't build it. | `lead: w(q1b, 'Now')`; zoom on `p2-typed` |
| Enter | `p2-typed` | `p2-enter` | q2 "I tell it the ten millisecond check is enough to debounce, as the GPIO input video showed, so it doesn't add code you haven't seen. And printf, so the board also tells you what it did." `say`: …print F… | callout "debounce · from GPIO input" |

### 11 · Pi works (sped up)

| Action | Start | End | VO | Camera / spot / callout |
|---|---|---|---|---|
| Pi edits main.c | `p2-enter` | `p2-done` | w4 "Pi changes main.c, and tells you what it did." (+ one line from its real summary) `say`: Pie changes main dot C… | `maxRate` 4–6; zoom on the summary at the end |

### 12 · What changed

| Action | Start | End | VO | Camera / spot / callout |
|---|---|---|---|---|
| Restore Panel, Ctrl+J (cut) | `ed2-restore-click` | `ed2-editor` | f0 "Close the panel again, and look at what changed. The setup lines are the same as before." | spot `ed2-setup` on "the same" |
| spot | `ed2-state` | | f1 "led_on remembers whether the LED is on, and last remembers the button's level from the time before." `say`: L E D on remembers… | spot `ed2-state` |
| spot | `ed2-read`, `ed2-drop` | | f2 "A press is a change: one, then zero. So the code only acts when last was one and the new level is zero, just like counting presses in the GPIO input video." | spot `ed2-drop`; callout "1 → 0 = a press · from: GPIO input" |
| spot | `ed2-toggle`, `ed2-write` | | f3 "The exclamation mark means not: it flips led_on, so true becomes false, and false becomes true. Then gpio_set_level puts that on the LED." `say`: …it flips L E D on… G P I O set level… | spot `ed2-toggle` then `ed2-write`; callout "! = not" |
| spot | `ed2-print` | | f4 "And printf prints LED on or LED off, whichever it is now." `say`: And print F prints, LED on, or LED off… | spot `ed2-print` |
| spot | `ed2-last` | | f5 "At the end of each loop, last takes the new level, ready for the next time round." | spot `ed2-last` |

### 13 · Run 2

| Action | Start | End | VO | Camera / spot / callout |
|---|---|---|---|---|
| wrench | `r2-build-item` | `r2-build-done` | s1 "Build it again. This time, only main.c has changed, so it's quick." `say`: …main dot C… | spot icon, then the toast; `maxRate` only after the click |
| lightning | `r2-flash-item` | `r2-flash-done` | s2 "Flash it." | spot icon |
| monitor | `monitor-item` | `mon-app` | s3 "And this time, open the monitor too, to see what the board prints." | spot icon; the boot log at `maxRate` 2 |
| | `mon-app` | `press-1` | s4 "After its start-up messages, the board calls app_main, and then it waits for the button." `say`: …calls app main… | spot `mon-app` |

### 14 · Presses (real time; bench clip 2 beside the monitor)

| Action | Start | End | VO | Camera / spot / callout |
|---|---|---|---|---|
| a person presses the button `PRESSES` (4) times | `press-1` | `mon-presses` | s5 "Press the button, and the LED comes on, and the monitor says LED on. Press it again, and it goes off." | split: monitor rows (zoom on `mon-presses`) + bench clip 2 lined up on `press-1` (the first LED on); each new row ticks on its `press-N` |
| | | | s6 "Every press gives exactly one line, so the ten millisecond check really is enough for this button." (**only if** the take and the bench clip agree: one line per press) | — |
| Ctrl+] | `monitor-exit` | `end` | s7 "Stop the monitor with Control and right bracket." | callout "Ctrl+]" |

### 15 · Payoff

| Action | Start | End | VO | Camera / spot / callout |
|---|---|---|---|---|
| hold `end` (zoomed out) | `end` | `END` | z1 "So you said what you wanted in plain words, named the calls you know, read every line Pi wrote, and ran it on the board." `say`: …every line Pie wrote… | recap pills: say it · name the calls · read it · run it |
| | | | z2 "That's Basic GPIO: an output, an input, and both working together. Next up is Core skills." | card "Next up: Core skills" (nothing about its contents) |

## Terms (defined where first used here, or re-defined from earlier videos)

Every term below was defined in an earlier video; the line that re-uses it says it in plain words
again where it matters: *terminal* (install-pi), *prompt*, *agent* (ai-agents, install-pi),
*Maximize Panel* (install-pi), *pull-up*, *active low*, *polling*, *debounce* (gpio-input; f2/q2
re-say them), *tick* (gpio; e6 says "ten milliseconds, one tick"), *build / flash / monitor*
(first-project). New in this video: *the same conversation* (q1, plain words) and the `!`
operator (f3: "means not", with a callout).

## Bench camera (optional, the author's call)

Two short clips of the board, filmed on the bench: (1) hold the button → the LED lights, let go
→ dark, twice; (2) four presses → on, off, on, off, filmed while the take's monitor runs, so
`press-1` (the first `LED on` row) lines the clip up with the monitor. Without bench footage,
beats 2, 9 and 14 use the explainer board drawing from `gpio-input` driven by the `press-*`
times (label it `illustration`).
