# Setup intro: storyboard v1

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
| 1 | Welcome (the want) | who I am, the course's name; a gadget idea (a plant pot that lights up when the soil is dry); the tiny computer inside it |
| 2 | What it is | microcontroller = a whole computer on one chip running one program; the ESP32 family by Espressif; most have Wi-Fi and Bluetooth |
| 3 | With an AI agent | AI agent, prompt; the agent can get it wrong (`vTaskDelay(500)` = 5 s); these videos teach you to read every line; ESP-IDF in C |
| 4 | How it's taught | modules; three parts: theory videos, an AI build, the real board on camera |
| 5 | The map | Setup's four videos, the first two with their result |
| 6 | What you need | a computer (Windows, macOS, Linux); for the first project an ESP32 board and a USB cable; no experience needed |
| 7 | Go | "First up: installing ESP-IDF" |

## 1 · Welcome
| VO | Visual |
|---|---|
| w1 "Hi, my name is Mair Swartz." | `Mair Swartz` fades up |
| w1b "Welcome to Learn ESP32." | `WELCOME TO` and the title **Learn ESP32** in gradient type |
| w2 "Let's say you have an idea for a gadget: a plant pot with a light that comes on when the soil gets too dry." | a plant pot with a probe in the soil and a small LED on the rim; the soil dries during the sentence (dark brown → pale, `soil: damp` → `dry`), the leaves droop, and the LED comes on at "dry": `water me!` |
| w3 "Inside a gadget like that, there's a tiny computer that reads the soil and switches the light." | the pot fades back; a cut-away: probe → a chip → LED, the wires lighting from probe to chip, then chip to LED |

## 2 · What it is
| VO | Visual |
|---|---|
| e1 "That tiny computer is called a microcontroller." | the chip grows to the middle; the word **microcontroller** under it |
| e2 "It's a whole computer on one chip, and it runs one program, which controls the parts that are wired to it." | inside the chip: `processor`, `memory`, `pins`; a file `main.c` slides into it (`one program`); pins → LED and probe light up |
| e3 "The ESP32 is a family of microcontrollers, made by a company called Espressif." | the WROOM module drawing; a row of chip names: ESP32 · ESP32-S3 · ESP32-C3 · ESP32-C6 · `by Espressif` |
| e4 "They're small, and most of them have Wi-Fi and Bluetooth built in." | Wi-Fi and Bluetooth icons beside the module; caption `most ESP32 chips: Wi-Fi + Bluetooth` |

## 3 · With an AI agent
| VO | Visual |
|---|---|
| a1 "This course is about building ESP32 projects with the help of an AI agent." | split frame: a prompt box (left), an empty `main.c` (right); title `you + an AI agent` |
| a2 "An AI agent is a program that writes code for you, from what you ask it in plain words." | the prompt types itself: `Make the LED on GPIO 2 blink once a second.` → an agent badge pulses → the blink program fills `main.c` line by line |
| a3 "What you ask it to do is called a prompt." | the prompt box gets its label: **prompt** |
| a4 "But an agent can get things wrong, and if you can't read its code, you can't tell." | one line turns red: `vTaskDelay(500);` with a note `waits 5 s, not half a second`; a `?` over the reader |
| a5 "So these videos teach you how the ESP32 works, one idea at a time, until you can read every line the agent writes." | the line is fixed to `vTaskDelay(pdMS_TO_TICKS(500));`; green ticks run down the code, line by line |
| a6 "The code is plain ESP-IDF, which is Espressif's own toolkit for writing ESP32 programs, in the C programming language." | badges `ESP-IDF · Espressif's toolkit` and `C · the language`; the code stays |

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
