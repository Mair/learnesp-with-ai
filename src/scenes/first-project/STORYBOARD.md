# first-project: storyboard

**Narration** follows `SCRIPT.md` "Sound like a teacher, not a list"; the exact lines are in
`timeline.ts` `VO`. Slug `first-project`, composition `FirstProject`, output
`out/0-setup/2-first-project.mp4`. After `install-esp-idf`; next: working with an AI agent (Setup's third video).

**Goal:** a beginner makes an empty ESP-IDF project, adds one `printf`, picks the chip, builds,
then flashes it and sees "Hello world!" in the monitor, clicking along.

**Take:** one continuous recording (`capture/takes/first-project.ts`): VS Code with the
extension and ESP-IDF v6.1 from `install-esp-idf` (home `capture/.devhome` shown as
`/home/learner`), workspace `/home/learner/esp32` (empty). Step pills top left.

**Status (v2, 2026-11-11):** the whole flow in one take on an **ESP32-S3** (`BOARD=/dev/ttyACM2
TARGET=esp32s3 npm run first-project:take`); the course author chose the S3 for this video. The
chip step: "Choose the chip on your board. The one I have here is an ESP32-S3, so I choose
esp32s3. If your board has a different chip, choose that one instead." (v3: no claim about which
chip the rest of the course uses; the debug list: "Choose the first entry", no claim about
debuggers. v4: both ways in shown, the Espressif icon and the command palette.) Only the S3's port shows in the picker.

**v5 (2026-11-20, review):** narrated in the author's cloned voice (`chatterbox:mair`). The outro
points to the next video in the current course order, "working with an AI agent" (not Basic GPIO).
Every new word gets a plain-words definition at first use (the setup intro promises it): command
palette (a search box for every command), function (a named block of code) and the include line
(brings in ready-made code like printf; new line t3b), status bar (the strip along the bottom),
build (turns your code into something the chip can run; "builds all of ESP-IDF", not "compiles"),
serial port (the connection your computer uses to talk to the board), flash (copies the program
into the board's memory), monitor (shows what the board prints). The second list after the chip
no longer says "debug": "Next, it shows a second list. For now, choose the first entry." The
step pill is hidden while the camera is zoomed on a list at the top (it covered their titles).

| # | Beat | Take events | VO (gist) | Visual |
|---|---|---|---|---|
| 0 | intro | `begin` → `palette` | last video installed it; now the first program, prints Hello world; the five steps; start in the empty esp32 folder | card: five steps; sidebar zoom |
| 1 | way1, act2–3, adv | `icon` → `wizard` | Step one: create the project, two ways to start. The first: the Espressif icon; the folder is still empty, so it asks to turn the extension on; Activate Anyway; it lists its commands; under Advanced, the New Project Wizard (from templates or examples) | sidebar, toast, Advanced / wizard rows |
| 1 | new1–2, askname | `wizard` → `name` | for an empty project, the second way: Ctrl+Shift+P; run ESP-IDF: Create New Empty Project; it asks for a name | palette zoom, callout Mac ⇧⌘P |
| 1 | name, folder | → `folder-click` | type hello_world, Enter; it starts in esp32, click OK | input, OK spot |
| 1 | created, win2 | → `open-click`, `win2` | creates it, offers to open it; Open hello_world; opens in a new window | toast, button |
| 1 | tour1–3 | `cmake` → `type-start` | same shape every time: CMakeLists = a project; code in main → main.c; an include and an empty app_main; a function = a named block of code, the include brings in ready-made code like printf; app_main is where your program starts (ESP-IDF sets up, then calls it) | spots on rows and lines |
| 2 | code1–3 | `type-start` → `target-item` | step two: type this printf; printf sends text down the USB cable, \n ends the line; Ctrl+S | typed line spot, callouts |
| 3 | chip1–5 | `target-item` → `build-item` | step three: which chip; chip icon; choose your chip: mine is an ESP32-S3 → esp32s3, otherwise yours; debug list: not used, the first entry (S3 via built-in USB-JTAG); Target ESP32S3 Set Successfully | status icon, list rows, toast |
| 4 | build1–3 | `build-item` → `end` | step four: build; wrench = Build Project; first build ~1 min (compiles ESP-IDF too), later only what changed; Build Successful + size | icon, panel ×N, toast, size line |
| 5 | port1–2 | `port-item` → `port-done` | step five: plug the board in; plug icon, pick its port | status icon, port row |
| 5 | flash1–4 | `flash-item` → `flash-done` | lightning = Flash Device; (first time: UART); Flash Done | icon, toast |
| 5 | mon1–4 | `monitor-item` → `monitor-exit` | monitor icon; the board restarts and prints its boot messages, then Hello world!; app_main returns; Ctrl+] stops the monitor | terminal, "Hello world!" spot |
| 6 | outro | | that's your first program; next: working with an AI agent | full view |

Port names per OS are said once (Linux /dev/tty…, Windows COM…, Mac /dev/cu.…) with a callout.
