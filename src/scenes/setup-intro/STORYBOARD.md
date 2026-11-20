# Setup intro: storyboard v2

- **v2 (20 Nov 2026, the author):** the plant pot is replaced by the course trailer's letterbox
  (w2, w3; e4 links Wi-Fi to the phone message), and the whole video is re-voiced in the second
  recording (`voices/mair/ref-2.wav`). The drawings are shared with the trailer
  (`src/scenes/intro/letterbox.tsx`).
- **v2, second pass (20 Nov 2026, the author):** the course is **Learn ESP32 with AI** (w1b, the
  title and the kicker); the code is syntax-coloured (a new rule, `STYLE.md` "Code on screen");
  the trailer's reasons for learning how the ESP32 works are in: more and more code is written
  by AI (a1), the agent's program is the letterbox one and it works (a3b), and two new scenes,
  `goal` (the trailer's Goal scene on this video's cues: what the agent knows vs what you're
  aiming for, flat in days on a battery, sleep until the flap opens) and `steer` (your goal →
  the AI agent → you check it).

- Slug `setup-intro`, composition `SetupIntro`, output `out/0-setup/0-setup-intro.mp4`, about 2½ min.
- **The course's first video**, and the Setup module's intro. A section intro (`SCRIPT.md`,
  "Section intro"), with two beats added for a course opening: a first-person welcome, and how
  every module is taught.
- Narrated in the author's cloned voice (`chatterbox:mair`), first person.
- v1 rendered (2:48). Voicing notes: the name and the course in one sentence came out garbled
  ("I'm S.W.A.R.T.", "loan ESP32"), so the welcome is two short lines, with "my name is" as in
  the author's own recording; Whisper hears the name as "Mayor Swartz" (his own recording: "Meir
  Swartz"), to be checked by ear. "What you ask it is called" came out as "ask of" → "What you
  ask it to do is called".
- Decisions (the author, 17 Nov 2026): one video (no separate trailer); show *how* modules are
  taught but no list of later modules; open in first person; AI is the headline, with the
  theory videos as how you understand what the agent writes; "an ESP32 board", no model named.
- Every claim is in `FACTS.md`. Nothing promises later modules (`AGENTS.md`, "The course is
  organic"); the two Setup videos that aren't made yet get a title only, and no slug.
- Words defined on first use, with a picture: microcontroller, ESP32, AI agent, prompt,
  ESP-IDF, C, module, editor.

| # | Scene | Job |
|---|---|---|
| 1 | Welcome (the want) | who I am, the course's name; a gadget idea (a letterbox that lights up and messages your phone when a letter comes in); the tiny computer inside it |
| 2 | What it is | microcontroller = a whole computer on one chip running one program; the ESP32 family by Espressif; most have Wi-Fi and Bluetooth |
| 3 | With an AI agent | more and more code is written by AI; AI agent, prompt; the letterbox program, and it works; the agent can get a line wrong (`vTaskDelay(50)` = ½ s); these videos teach you to read every line; ESP-IDF in C |
| 3b | What you're aiming for | the agent only knows what you asked for; on a battery the program is flat in days; to last months the chip sleeps until the flap opens: a different program |
| 3c | You steer | when you know how the ESP32 works, you tell the agent your goal and check what it builds |
| 4 | How it's taught | modules; three parts: theory videos, an AI build, the real board on camera |
| 5 | The map | Setup's four videos, the first two with their result |
| 6 | What you need | a computer (Windows, macOS, Linux); for the first project an ESP32 board and a USB cable; no experience needed |
| 7 | Go | "First up: installing ESP-IDF" |

## 1 · Welcome
| VO | Visual |
|---|---|
| w1 "Hi, my name is Mair Swartz." | `Mair Swartz` fades up |
| w1b "Welcome to Learn ESP32 with AI." | `WELCOME TO` and the title **Learn ESP32** / **with AI** (the trailer's title) |
| w2 "Let's say you have an idea for a gadget: a letterbox that switches on a light, and sends a message to your phone, when a letter comes in." | the course trailer's letterbox: green steel, on a post by a gate, front view; an envelope drops into the slot on "letter", the LED lights (`light on`) and a phone gets "Letterbox · A letter just arrived" |
| w3 "Inside a gadget like that, there's a tiny computer that notices when the flap opens, and switches on the light." | a cut-away: a switch on the flap → a chip → LED; the switch opens on "flap" (`flap open`), then the wire to the LED lights on "switches" |

## 2 · What it is
| VO | Visual |
|---|---|
| e1 "That tiny computer is called a microcontroller." | the chip grows to the middle; the word **microcontroller** under it |
| e2 "It's a whole computer on one chip, and it runs one program, which controls the parts that are wired to it." | inside the chip: `processor`, `memory`, `pins`; a file `main.c` slides into it (`one program`); pins → LED and probe light up |
| e3 "The ESP32 is a family of microcontrollers, made by a company called Espressif." | the WROOM module drawing; a row of chip names: ESP32 · ESP32-S3 · ESP32-C3 · ESP32-C6 · `by Espressif` |
| e4 "They're small, and most of them have Wi-Fi and Bluetooth built in, so a letterbox like that can send a message to your phone." | Wi-Fi and Bluetooth icons beside the module; `built into most ESP32 chips`; on "phone": `letterbox → Wi-Fi → your phone` |

## 3 · With an AI agent
All code is syntax-coloured (`highlightC`).

| VO | Visual |
|---|---|
| a1 "Today, more and more code is written by AI, and this course is about building ESP32 projects with the help of an AI agent." | split frame: a prompt box (left), an empty `main.c` (right) |
| a2 "An AI agent is a program that writes code for you, from what you ask it in plain words." | the prompt types itself: `Light the LED when the letterbox flap opens.` → an agent badge pulses → the letterbox program fills `main.c` line by line |
| a3 "What you ask it to do is called a prompt." | the prompt box gets its label: **prompt** |
| a3b "And the program works: open the flap, and the light comes on." | `✓ it works: flap opens → light on` under the agent |
| a4 "But an agent can get a line wrong, and if you can't read its code, you can't tell." | one line turns red: `vTaskDelay(50);` with a note `waits ½ s, not 50 ms`; a `?` |
| a5 "So these videos teach you how the ESP32 works, one idea at a time, until you can read every line the agent writes." | the line is fixed to `vTaskDelay(pdMS_TO_TICKS(50));` (the value in amber); green ticks run down the code |
| a6 "The code is plain ESP-IDF, which is Espressif's own toolkit for writing ESP32 programs, in the C programming language." | badges `ESP-IDF · Espressif's toolkit` and `C · the language` |

## 3b · What you're aiming for (the course trailer's Goal scene)
| VO | Visual |
|---|---|
| g1 "There's a second reason. The agent only knows what you asked for, not what you're aiming for." | the letterbox, cut away; WHAT THE AGENT KNOWS: the prompt; on "aiming": WHAT YOU'RE AIMING FOR, dashed: `runs on a battery for months` · `not in the prompt` |
| g2 "Your letterbox is out by the gate, with no power socket, so it runs on a battery, and this program drains it in days." | the letterbox moves to the gate; a crossed-out plug, `no socket`; a battery inside; THE AGENT'S PROGRAM as a cycle (check the flap → set the LED → wait 50 ms), `awake all day`; the battery empties: `✗ flat in days` |
| g3 "To last for months, the chip has to sleep, with almost everything in it switched off, until the flap swings open." | A DIFFERENT PROGRAM: sleep ☾ → flap opens → wake → light the LED; the battery refilled, barely moving: `✓ lasts months` |
| g3b "And that's a whole different program." | the cycle keeps turning |

## 3c · You steer
| VO | Visual |
|---|---|
| s1 "When you know how the ESP32 works, you can tell the agent your goal, and check what it builds." | three boxes: ◎ **your goal** → the agent badge, **the AI agent** → ✓ **you check it**, each on its word |

## 4 · How it's taught
| VO | Visual |
|---|---|
| h1 "The course is split into modules, and a module is a group of videos on one topic." | three dim cards appear in a row |
| h2 "Each module is taught in three parts. First, short animated videos like this one explain each idea, with pictures." | card 1 lights: **Theory** · `animated videos, one idea each` · a small animation (an LED switching, with `1` / `0`) |
| h3 "Then you watch an AI agent build a small app from a prompt, using those ideas." | card 2 lights: **Build** · `an AI agent writes the app` · a mini editor: prompt line, then code lines appearing |
| h4 "And when there's something to see, you see the real board do it, on camera." | card 3 lights: **On the bench** · `the real board, on camera` · a camera frame with the LED blinking, a red `REC` dot |

## 5 · The map
| VO | Visual |
|---|---|
| m1 "This first module gets your computer ready, and it has four videos." | four dim cards, a numbered path |
| m2 "First, you install VS Code, which is the editor you write your code in, and then ESP-IDF itself." | card 1: **Install ESP-IDF** · `VS Code, the ESP-IDF extension and ESP-IDF` · a terminal `idf.py --version` → `ESP-IDF v6.1` · `install-esp-idf` |
| m3 "Then you create your first project, and run it on a board, where it prints Hello World." | card 2: **Your first project** · `an empty project that prints Hello world!` · a monitor printing `Hello world!` · `first-project` |
| m4 "The third video shows you how to work with an AI agent." | card 3: **Working with an AI agent** (no slug) |
| m5 "And the last one is about the different ESP32 chips and boards." | card 4: **Chips and boards** (no slug) |

## 6 · What you need
| VO | Visual |
|---|---|
| n1 "To follow along, you need a computer running Windows, macOS or Linux." | a laptop; chips `Windows` · `macOS` · `Linux` |
| n2 "For the first project, you also need an ESP32 board, and a USB cable to connect it." | the board and the USB cable appear beside the laptop |
| n3 "If you already have an ESP32 board, start with that one." | the board gets a ✓ |
| n4 "And you don't need any experience with microcontrollers, because every new word is explained the first time it comes up." | checklist: computer · ESP32 board + USB cable · no experience needed |

## 7 · Go
| VO | Visual |
|---|---|
| z1 "First up: installing ESP-IDF." | the Install ESP-IDF card grows to fill the frame: "next: Install ESP-IDF → `install-esp-idf`" |
