# Logging and esp_err_t: storyboard v1 (as built)

> **Built 29 Nov 2026** on the MacBook: voiced in `chatterbox:mair`, rendered to
> `out/2-core-skills/1-logging.mp4` (8:13, 492.8 s). Scene times: see "Scenes" below. The tables
> are the script as built (`text`; the clone reads `say` where `timeline.ts` gives one).
> Re-voiced after the first plan: c1 ("three logging lines" heard "mines" → "three logging calls"),
> c1b ("held counts" heard "Help counts" → "The variable held counts"), c2 ("the logging calls" came
> out "locking calls" → "the calls for logging"), m1 ("with all this" came out "with authors" → cut),
> s5 ("raise a setting" heard "the setting" → "change a setting"); after the first render: a1
> ("ESP-IDF's call" heard "ESP IDS call" / "ESPIDF score" → "the ESP-IDF call"), x2 ("structs" heard
> "struts" → `say` "C primer. Pointers, and structs."). l2's `text` follows the voice ("something
> fails"; its `say` still reads "failed": the clone says "fails").

- Slug `logging`, composition `Logging`, `NUMBER = 1`, `SECTION = '2-core-skills'`, output
  `out/2-core-skills/1-logging.mp4`, stems `out/2-core-skills/1-logging-stems/`. Narrated in the
  author's clone (`chatterbox:mair`, Turbo, `ref-2.wav`).
- Module 2 (Core skills), video 1, after `core-skills-intro`. **Delivers the intro's map card**
  "Logging and esp_err_t": "logging means your program writes short messages about what it's
  doing, and you see them in the monitor"; "each message has a level, which says how serious it
  is, and a tag, which says which part of the program wrote it"; "most ESP-IDF calls hand back a
  result, called an esp_err_t: ESP_OK when nothing went wrong, or an error code with a name, like
  ESP_ERR_INVALID_ARG". Same words: logging, level, tag, esp_err_t, error code with a name.
- **The thread:** the Basic GPIO button and LED (LED on GPIO 2, button on GPIO 18), grown: a press
  switches the LED, a press under 50 ms is ignored with a warning, and the program says what it
  saw. The problem runs it with `printf` (real QEMU run), the answer with `ESP_LOGI`/`ESP_LOGW` on
  the same picture and the same presses. QEMU has no button: the presses are simulated (labelled).
- Every log line, error and crash on screen is real QEMU output (`lab/`, `FACTS.md` "Lab").
- Words defined on first use, each with a picture: placeholder (`%d`, then `%s`), level (re-said),
  tag, string, logging (re-said, hero), the line's four parts, the five levels, esp_err_t (re-said),
  error code, ESP_OK (re-said), `return`, ESP_ERROR_CHECK (re-said from `gpio`), menuconfig (one line:
  "the menu of project settings"), monitor (re-said).
- Not taught (deliberately): `char *` (the tag line is "copy it as it is"), `LOG_LOCAL_LEVEL`,
  `ESP_ERROR_CHECK_WITHOUT_ABORT`, `ESP_RETURN_ON_ERROR`, Log V2, colours option, early/DRAM logs.
  menuconfig is named once, with no promise about what the menuconfig video shows.

| # | Scene | Job |
|---|---|---|
| 1 | problem | the want on the bench; first try `printf` (with `%d` defined); run for real: ✓ it prints; ESP-IDF's own line has a letter, a time, a name, yours don't; ✗ no level · ✗ no name · ✗ can't turn them down |
| 2 | answer | same picture: the lines become `ESP_LOGI`/`ESP_LOGW`; the same presses (real run) → level letter, time, tag `button`, colours; the ✗ rows flip to ✓; the catch ✗ (11 000 characters a second); "logging" named, the intro's definition |
| 3 | call | the whole program first (two panels), `held` explained, the new include and the tag line; then the Explainer `ESP_LOGI(TAG, "press of %d ms: LED %d", held, led);` with three cards (tag · text · values); views: the tag (a string, "copy as is", every line says who wrote it) · the text (placeholders, `%s`, no `\n`) · what comes out (four parts, colours) |
| 4 | levels | the ladder E W I D V, what each is for, with this program's messages; all five in a row → three lines (real run); the default level is Info |
| 5 | levelset | Explainer `esp_log_level_set("button", ESP_LOG_WARN);` (tag · level); views: down (real run: E, W) · one tag or `"*"` · up is limited (VERBOSE → still three lines, real run; built in; menuconfig once) |
| 6 | errt | a call hands back a result (`esp_err_t`, a whole number); ESP_OK = 0 and named codes; GPIO 34 → ESP_ERR_INVALID_ARG; `esp_err_t err = …; if (err != ESP_OK) { ESP_LOGE…; return; }`; `%d` → 258 (real run) → `esp_err_to_name` + `%s` → the name (real run); the gpio driver's own line |
| 7 | check | Explainer `ESP_ERROR_CHECK(gpio_set_direction(LED, GPIO_MODE_OUTPUT));`; views: what it prints (real run, each part labelled), stops, restarts · not around `gpio_get_level` (real run, button simulated released) |
| 8 | mistakes | three traps on real output: `%s` given an int (no warning, crash at the first press, restarts) · a log line every pass (100 lines a second, the press scrolls away) · ESP_ERROR_CHECK on a failing call (restart loop); each with its fix in green |
| 9 | payoff | "That's logging and esp_err_t." + a five-row recap; Next up: C primer: pointers and structs |

The per-line script with its visuals follows; it is regenerated from `timeline.ts` after every
voice plan (see the end of this file).

## Scenes (as built, 8:13, 492.8 s)

problem 0:00–1:10.0 · answer 1:10.0–1:58.2 · call 1:58.2–3:36.6 · levels 3:36.6–4:28.0 ·
levelset 4:28.0–5:08.5 · errt 5:08.5–6:14.2 · check 6:14.2–6:55.6 · mistakes 6:55.6–7:55.4 ·
payoff 7:55.4–8:12.8

## The script as built (times are absolute; `text` as written)

## problem · 0:00.0–1:10.0

| at | VO | Visual |
|---|---|---|
| 0:00.6 | p1 "Let's say you want the button and LED from Basic GPIO to tell you what's going on: each press, how long it lasted, and what the LED did." | the Basic GPIO bench (WROOM, LED + 220 Ω on GPIO 2, button on GPIO 18); on "each" a press, the LED comes on, `held 200 ms` beside the button |
| 0:10.9 | p2 "The obvious first try is printf, which you used in your first project to print Hello world." | a code card `main.c · the lines that print` with the three `printf` lines (syntax-coloured) |
| 0:16.6 | p2b "printf can fill in numbers, too. Each %d in the text is a placeholder: printf swaps it for the next value after the text, as a whole number." | under the card `"press of %d ms: LED %d"  ←  held = 200, led = 1`, then on "swaps" `→ press of 200 ms: LED 1` · `%d = a placeholder for a whole number` |
| 0:27.5 | p3 "Flash it, press the button a few times, and every press shows up in the monitor, where you see what the board prints. So the first part works: it prints." | on "Flash" the monitor (`monitor · shows what the board prints`) slides in on the right: `I (1607) main_task: Calling app_main()`, then from "press" the five printf lines (real v1 run), each with its press on the bench (button down, LED toggles, `held N ms`); footnote `recorded in QEMU (ESP32 emulator) · the presses are simulated`; on "prints" `✓ it prints` |
| 0:37.2 | p4 "But look at the line above yours, which ESP-IDF printed itself. It starts with a letter, a time, and a name. Your lines have none of that." | on "letter", "time", "name" the `I`, `(1607)` and `main_task` of ESP-IDF's line are boxed amber; on "none" red, left of the monitor: `your lines: no letter · no time · no name →` |
| 0:46.0 | p5 "With no level, which says how serious a line is, the press that was too short looks just like the normal ones." | `✗ no level: the too-short press looks like the rest`; the `press of 20 ms is too short, ignored` line outlined red on "short" |
| 0:52.6 | p6 "With no name, you can't tell which part of a bigger program printed a line." | `✗ no name: which part of the program printed it?` |
| 0:57.3 | p7 "And you can't turn them down. To quiet these lines, you'd have to delete them from your code." | `✗ can't turn them down: you'd delete them` |
| 1:02.7 | p8 "So how do you print messages that say how serious they are, and where they came from?" | everything dims; `how serious? · where from?` centred |

## answer · 1:10.0–1:58.2

| at | VO | Visual |
|---|---|---|
| 1:10.5 | a1 "You swap printf for ESP_LOGI, the ESP-IDF call for an info message, and ESP_LOGW for the warning." | same picture; on "ESP" the first two lines of the card become `ESP_LOGI(TAG, …)` (no `\n`), on "warning" the third becomes `ESP_LOGW`; `printf → ESP_LOGI · ESP_LOGW · no \n at the end` |
| 1:19.0 | a2 "Same program, same presses. Now every line starts with a level letter, a time, and a tag, button, which names the part of the program that wrote it." | on "Same" the monitor clears and the real v0 run plays with the same presses: `I (1604) button: ready: …`, `I (2804) button: press of 200 ms: LED 1`, … `W (4224) button: press of 20 ms is too short, ignored` (yellow), …; on "letter", "time", "tag" the parts of the ready line are boxed; `✗ no name` flips to `✓ a tag on every line: button` on "tag" |
| 1:29.1 | a3 "The warning stands out in yellow, and the normal lines are green." | the W line outlined yellow; `✗ no level` flips to `✓ a level: the warning stands out in yellow` |
| 1:32.6 | a4 "And one more call can turn a tag's messages down, without deleting a single line." | `✗ can't turn them down` flips to `✓ a tag's messages can be turned down` |
| 1:38.1 | a5 "There's one catch, though: the cable to the monitor only carries about eleven thousand characters a second, so a program that logs too much drowns its own messages." | `✗ the catch: ~11 000 characters a second → too much logging drowns itself` |
| 1:48.9 | a6 "Writing messages like these is called logging: your program writes short messages about what it's doing, and you read them in the monitor." | everything dims; **logging** (hero gradient) on "logging"; `your program writes short messages about what it's doing · and you read them in the monitor`; two real lines (I green, W yellow) under it |

## call · 1:58.2–3:36.6

| at | VO | Visual |
|---|---|---|
| 1:58.7 | c1 "Here's the whole program. It's the button and LED from Basic GPIO, with three logging calls in it." | the whole program in two panels, `main.c · the top` (includes, pins, the tag line, app_main's setup and the ready line) and `main.c · the loop, inside app_main`; on "three" the three ESP_LOG lines are lit amber |
| 2:06.0 | c1b "The variable held counts how long the button is down: ten milliseconds for every pass of the loop. When you let go, a press under fifty milliseconds is ignored, and a longer one switches the LED." | the loop lines light in turn: `held = held + 10;` (on "counts"), `ESP_LOGW…` (on "ignored"), `ESP_LOGI…` (on "switches"); notes `held + 10 ms on every pass while the button is down` · `let go: under 50 ms → ignored · longer → the LED switches` |
| 2:17.9 | c2 "At the top, there is a new include, esp_log.h, which brings in the calls for logging, and a new line that names the tag." | everything dims but `#include "esp_log.h"` (lit on "include", note `"esp_log.h" brings in the logging calls`) and `static const char *TAG = "button";` (lit on "tag", note `one line names the tag`) |
| 2:26.4 | e1 "ESP_LOGI takes three things: the tag, then the text, then the values that go into the text." | the panels lift away; the call line `ESP_LOGI(TAG, "press of %d ms: LED %d", held, led);` fades in, three cards land on their words: TAG (tag · "button" · which part wrote it), the text (text · your message · with placeholders), held, led (values · fill the placeholders) |
| 2:33.6 | e2 "The tag is a name for this file's messages. Here, TAG holds the word button, in double quotes. A piece of text like that is called a string." | view `the tag`: `static const char *TAG = "button";` big; `"button"` boxed amber on "button" (`the tag: the word button, in double quotes`), `string = a piece of text` on "string" |
| 2:43.0 | e3 "The words in front of TAG are how C writes a fixed piece of text. For now, copy that line exactly as it is." | `static const char *` boxed dashed: `how C writes a fixed piece of text` · on "copy" `for now: copy the line exactly as it is` |
| 2:50.8 | e3b "ESP-IDF's own parts have tags of their own, like main_task and gpio, so every line says who wrote it." | `EVERY LINE SAYS WHO WROTE IT`: three real lines with their tags boxed: `button` ← your code · `main_task` ← ESP-IDF: starts app_main · `gpio` ← ESP-IDF: the GPIO driver |
| 2:58.9 | e4 "The text works just like printf's. Each %d is replaced by the next value: first held, then led." | view `the text`: `"press of %d ms: LED %d", held, led` big; the first `%d` boxed with `held` lit on "held" (`1st %d ← held = 200`), the second with `led` on "led" (`2nd %d ← led = 1`), then `→ press of 200 ms: LED 1` |
| 3:06.5 | e4b "For a value that is itself text, there's %s, which you'll need in a moment." | `%d → a whole number · %s → a value that is itself text` |
| 3:12.0 | e5 "And unlike printf, you don't end the text with backslash n. ESP_LOGI ends the line for you." | `printf("…\n")` with the `\n` struck red → `ESP_LOGI(TAG, "…", …)`; on "ends" `✓ ends the line for you` |
| 3:19.2 | e6 "Here's what comes out. First comes the level letter, I for info. Then, in brackets, the time, in milliseconds since the board started. Then the tag, and then your message." | view `what comes out` (recorded in QEMU): `I (2804) button: press of 200 ms: LED 1` at 46 px; each part boxed on its word with a label under it: level letter (I = info) · the time (ms since the board started) · the tag (who wrote it) · your message; `QEMU's clock: a board prints different times · the gaps between lines are real` |
| 3:30.4 | e7 "In the monitor, info lines are green, warnings are yellow, and errors are red." | three real lines on monitor black, each on its word: info · green, warning · yellow, error · red (`E (1591) button: LED setup failed: ESP_ERR_INVALID_ARG`) |

## levels · 3:36.6–4:28.0

| at | VO | Visual |
|---|---|---|
| 3:37.1 | l1 "There are five logging calls, one for each level, and the level says how serious a message is." | view `one call per level`: `level = how serious a message is` on "serious" |
| 3:42.6 | l2 "ESP_LOGE is for errors: something fails, and that part of the program can't carry on." | ladder row `ESP_LOGE · E · error · something failed: that part can't carry on · "LED setup failed"` (red) |
| 3:48.3 | l3 "ESP_LOGW is for warnings: something unexpected happened, but the program coped, like the press that was too short." | row `ESP_LOGW · W · warning · unexpected, but the program coped · "press of 20 ms is too short, ignored"` (yellow) |
| 3:55.5 | l4 "ESP_LOGI is for info: the normal events, like a press that switched the LED." | row `ESP_LOGI · I · info · the normal events · "press of 200 ms: LED 1"` (green) |
| 4:00.9 | l5 "ESP_LOGD is for debug: detail you only want while you hunt down a problem, like the button's level." | row `ESP_LOGD · D · debug · detail for hunting down a problem · "button level: 0"` (cyan) |
| 4:06.6 | l5b "And ESP_LOGV, verbose, is for every last detail, like each pass of the loop." | row `ESP_LOGV · V · verbose · every last detail · "loop pass 412"` (purple) |
| 4:13.8 | l6 "Here are all five in a row. Flash it, and only three lines come out." | view `all five in a row` (recorded in QEMU): the five calls in `app_main`; on "Flash" the monitor prints the real v10 lines E, W, I; on "three" `five calls → three lines` |
| 4:18.9 | l7 "That's because the default level is info. Info, warnings and errors print, but debug and verbose lines don't." | a compact ladder with a dashed amber line under I, `default: Info` (on "info"); D and V dim, `E · W · I print` / `D · V don't` (on "debug") |

## levelset · 4:28.0–5:08.5

| at | VO | Visual |
|---|---|---|
| 4:28.5 | s1 "To change a tag's level while the program runs, you call esp_log_level_set, with the tag, and the most detailed level you still want to see." | Explainer `esp_log_level_set("button", ESP_LOG_WARN);`, cards: "button" (tag · whose messages) on "tag", ESP_LOG_WARN (level · the most detail you still see) on "detailed" |
| 4:37.4 | s2 "Set button to warning, and its info line is gone. The error and the warning still print." | view `button → warning` (recorded in QEMU): the call above the five calls; the monitor prints the real v11 lines E and W; on "gone" `the info line: gone` and the I/D/V calls dim; `✓ the error and the warning still print` |
| 4:43.5 | s3 "That's how you quiet a part of the program that says too much. An asterisk, in place of the tag, sets every tag at once." | view `one tag, or every tag`: `quiet a part of the program that says too much: esp_log_level_set("gpio", ESP_LOG_ERROR);`; on "asterisk" `esp_log_level_set("*", ESP_LOG_WARN);` with `"*"` amber; `"*" = every tag at once →` button · gpio · main_task · boot … |
| 4:52.6 | s4 "But it can't go above what was built in. Set button to verbose, and you still get just three lines." | view `up is limited` (recorded in QEMU): the call with ESP_LOG_VERBOSE; the monitor prints the real v12 lines E, W, I; `VERBOSE → still three lines` |
| 4:58.8 | s5 "Debug and verbose lines are left out of the program when it's built, unless you change a setting in menuconfig, the menu of project settings." | `D and V are left out when the program is built`, then `unless a setting in menuconfig (the menu of project settings) lets them in`; a compact ladder cut under I, `built in: E · W · I`, D and V dim |

## errt · 5:08.5–6:14.2

| at | VO | Visual |
|---|---|---|
| 5:09.0 | r1 "Now for the second half: errors. Most ESP-IDF calls hand back a result when they're done, and its type is esp_err_t, which is just a whole number." | view `a call hands back a result`: `an ESP-IDF call` → (a dot travels along `hands back`) → `a result: esp_err_t` on "type", `= a whole number` on "number" |
| 5:20.2 | r2 "ESP_OK, which is zero, means nothing went wrong. Any other value is an error code, and each code has a name." | a table: `ESP_OK · 0 · nothing went wrong` (green) on "zero"; from "error" `ESP_FAIL · -1`, `ESP_ERR_NO_MEM · 0x101`, `ESP_ERR_INVALID_ARG · 0x102 = 258`, `ESP_ERR_TIMEOUT · 0x107` (red), each with its meaning |
| 5:28.3 | r2b "In the GPIO output video, gpio_set_direction on pin thirty-four handed back ESP_ERR_INVALID_ARG, which means an argument was wrong." | the ESP_ERR_INVALID_ARG row lights amber; `gpio_set_direction(GPIO_NUM_34, GPIO_MODE_OUTPUT) → ESP_ERR_INVALID_ARG (from the GPIO output video)` |
| 5:39.3 | r3 "To act on the result, keep it in a variable, and check it with if. If it isn't ESP_OK, log an error, and return, which leaves app_main early." | view `check it with if · log it by name` (recorded in QEMU): `app_main · the LED on GPIO 34, by mistake`: `esp_err_t err = gpio_set_direction(…);` lit on "variable", `if (err != ESP_OK) {` on "if", `ESP_LOGE(TAG, "LED setup failed: %d", err);` on "log", `return;` on "return" |
| 5:50.8 | r4 "Print the code with %d, and you get two hundred and fifty-eight, which doesn't tell you much." | `%d` amber; the monitor prints the real v3 lines; `258` outlined on its word; `%d → 258: not much help` |
| 5:56.2 | r5 "esp_err_to_name turns the code into its name, as text, so you print it with %s. Now the log says ESP_ERR_INVALID_ARG." | the log line changes to `ESP_LOGE(TAG, "LED setup failed: %s", esp_err_to_name(err));` (amber); the monitor reprints the real v2 lines, `ESP_ERR_INVALID_ARG` outlined on "says", `✓ the name, as text` |
| 6:04.9 | r6 "And the line above it comes from the GPIO driver, under its own tag, gpio, saying what was wrong with the pin." | `gpio` outlined cyan in `E (1591) gpio: io_num=34 can only be input`, `↖ the GPIO driver's own line` |

## check · 6:14.2–6:55.6

| at | VO | Visual |
|---|---|---|
| 6:14.7 | k1 "When a call should never fail, there is a shorter way: ESP_ERROR_CHECK, the wrapper from the GPIO output video. You put it around the call, and it checks the result for you." | Explainer `ESP_ERROR_CHECK(gpio_set_direction(LED, GPIO_MODE_OUTPUT));`, one card on "around": the call it wraps · its result, checked · not ESP_OK → print, stop, restart |
| 6:27.5 | k2 "If the result isn't ESP_OK, it prints the code and its name, the file and the line, and the call that failed." | view `when the result isn't ESP_OK` (recorded in QEMU · the LED on GPIO 34): the real v4 lines arrive on their words, `0x102 (ESP_ERR_INVALID_ARG)` outlined, notes `← the code and its name` · `← the file and the line` · `← the call that failed` |
| 6:35.2 | k3 "Then it stops the program, and the chip restarts." | `abort() was called …` `← the program stops`, `Rebooting...` `← the chip restarts` |
| 6:39.1 | k4 "Only wrap calls that hand back an esp_err_t. gpio_get_level returns the pin's level instead, and a released button reads one." | view `only around an esp_err_t`: `ESP_ERROR_CHECK(gpio_get_level(BUTTON));`; `int gpio_get_level(…) → the pin's level, not an esp_err_t` on "level"; `released button → 1` on "reads" |
| 6:48.4 | k5 "ESP_ERROR_CHECK takes that one for an error, and stops the program, even though nothing went wrong." | the line turns red, `≠ ESP_OK → "an error"`; the monitor prints the real v9 lines (`esp_err_t 0x1 (ERROR)`, `expression: gpio_get_level(BUTTON)`, `Rebooting...`; `the released button is simulated`); `✗ the program stops, though nothing went wrong` |

## mistakes · 6:55.6–7:55.4

| at | VO | Visual |
|---|---|---|
| 6:56.1 | m1 "Here are three mistakes people make. The first is a placeholder that doesn't match its value: here, %s, for text, gets held, which is a whole number." | view `a placeholder that doesn't match` (`MISTAKE 1 OF 3`): `ESP_LOGI(TAG, "press of %s ms: LED %d", held, led);` with `%s` boxed red and `held` red; `%s wants text` · `held is a whole number (200)` |
| 7:05.8 | m2 "The build gives no warning. But at the first press, the board crashes, and restarts." | `the build: no warning` on "warning"; the monitor (real v7): the ready line, then on "crashes" `Guru Meditation Error: Core  0 panic'ed (LoadProhibited). Exception was unhandled.` outlined red, the register dump line, `Rebooting...` |
| 7:11.3 | m3 "So check every placeholder against its value: %d for a whole number, %s for text." | `✓ %d for a whole number · %s for text` |
| 7:18.0 | m4 "The second is logging inside a fast loop. One info line on every pass makes a hundred lines a second, and the press you wanted to see scrolls away in the flood." | view `logging inside a fast loop` (`MISTAKE 2 OF 3`, shown slowed down): the loop with `ESP_LOGI(TAG, "held: %d ms", held);` red; the monitor scrolls the real v8 lines (`held: 120 ms` … `held: 200 ms`, `press of 200 ms: LED 1`, `held: 0 ms` …); `a line every pass (10 ms) → 100 lines a second`; on "scrolls" the press line is outlined as it scrolls away |
| 7:27.4 | m5 "So log the events, like a press, not every pass. Or make the detail a debug line, which stays out until you need it." | `✓ log events, like a press, not every pass` · `✓ or make the detail a ESP_LOGD line` |
| 7:36.2 | m6 "The third is ESP_ERROR_CHECK around a call that fails. When it fails, the board restarts, runs the same line, and fails again." | view `ESP_ERROR_CHECK around a call that fails` (`MISTAKE 3 OF 3`): `ESP_ERROR_CHECK(gpio_set_direction(LED, GPIO_MODE_OUTPUT));` red; the monitor (real v4) loops: `Calling app_main()` → `ESP_ERROR_CHECK failed…` → `Rebooting...` (red) ×3; `fails → restarts → the same line → fails again` |
| 7:45.5 | m7 "The board never gets past it. So keep ESP_ERROR_CHECK for calls that should never fail, and check the rest with if, and log them." | `it never gets past it` (red); on "keep" `✓ ESP_ERROR_CHECK for calls that should never fail · the rest: if, and log` |

## payoff · 7:55.4–8:12.8

| at | VO | Visual |
|---|---|---|
| 7:55.9 | x1 "So: log with a level and a tag, and check what each call hands back. That's logging and esp_err_t." | `Log with a level and a tag,` (on "log") `check what each call hands back.` (on "check"); **That's logging and esp_err_t.** (hero) on "That's"; recap rows: ESP_LOGI → a level, a time, a tag, your message · E W I D V → default Info · esp_log_level_set → turn a tag down · if (err != ESP_OK) → esp_err_to_name · ESP_ERROR_CHECK → never fails, else print, stop, restart |
| 8:04.9 | x2 "Next up: C primer: pointers and structs." | `Next up: C primer: pointers and structs` |
