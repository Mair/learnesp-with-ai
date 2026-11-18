# Course trailer: storyboard v2

- Slug `course-trailer`, composition `CourseTrailer`, output `out/promo/course-trailer.mp4`,
  2:23 (v2), 1920×1080 @ 30 fps. Captions burned in (social feeds autoplay without sound).
- **A promo, not a lesson**: for the survey, social posts and noticeboards. It is not in the
  course order; `setup-intro` stays the course's first video. (This reverses the 17 Nov 2026
  "no separate trailer" decision; the author asked for it on 18 Nov 2026.)
- Narrated in the author's cloned voice (`chatterbox:mair`, `ref-2.wav`), first person; the
  intro soundtrack (`scripts/intro-audio.ts`), resolving on the last line.
- **Why the course exists** (the author, 18 Nov 2026): an AI agent writes code that works for
  what you asked, but it can structure the program wrongly when it doesn't know your end goal.
  The course teaches you enough to tell it the goal and check what it builds.
- **The example: a letterbox alert.** A reed switch on the frame, a magnet on the flap (no
  sensor that rusts; the plant pot was dropped for that reason). The agent's program polls the
  switch with the chip awake; the goal it wasn't told, months on a battery by the gate, needs a
  chip that sleeps until the flap wakes it: a different program.
- **Look**: one idea per screen, one large object, ≤ ~6 words of on-screen text per beat,
  plenty of space; the house palette and meanings (amber = you / your code, cyan = structure,
  magenta = the signal, purple = the agent, green ✓, red ✗); real clips from the rendered videos.
- **Nothing promised**: the module map is labelled `the plan so far`; "help shape it" points
  to the survey. Words used are explained as they come: AI agent (VO k1), ESP-IDF (l2), module
  (n1). Module titles are shown as names only.
- Every claim is in `FACTS.md`.
- **v2 (the author's review, 18 Nov 2026)**: open on the problem (a letterbox that lights an
  LED or notifies your phone; a reed switch; an ESP32), with a realistic front view of the
  letterbox; the course is **Learn ESP32 with AI** (learnesp32.com is the original course, so
  no URL on the end card); the introduction says who the author is (creator of Learn ESP32,
  thousands taught) and why the new course exists; "and an AI agent" gets its own beat at 0:03.
  The name is voiced as "Maya" (how Mair is said: "Mayu"); on screen it stays "Mair".
  **v2 rendered (2:23).** Voicing notes: "A I" came out as "a ein" in y5 (now "A.I."); "still
  plain E S P I D F" was garbled (now "plain"); Whisper writes "reed" as "read" and "in C" as
  "NC" (cues avoid both).
- **v1 rendered (1:35)**, 18 Nov 2026. Voicing notes: "an AI agent writes the ESP32 program"
  came out as "tracks", so k1 says "will write your ESP32 program". Whisper hears the name as
  "Mayor/Matt Swartz" and "Learned ESP32": to be checked by ear.
- Assets in `public/course-trailer/` (not in git, like the rest of `public/`): the clips and
  stills from `survey/assets/clips|thumb/`, the module drawings from `survey/assets/art/`.

| # | Scene | Job |
|---|---|---|
| 0 | Problem | a letterbox that should light an LED or notify your phone; a reed switch and its magnet; magnet on the flap, switch on the frame; an ESP32 |
| 1 | Hook | plain words → an AI agent writes the program in seconds; the letterbox works ✓ |
| 2 | The goal | the agent doesn't know your goal: a battery by the gate; awake = flat in days; sleep until the flap opens = a different program |
| 3 | Why | who I am (creator of Learn ESP32); code is written by AI now, and AI can build the wrong thing; the new course, Learn ESP32 with AI |
| 4 | The look | animated (real clips), plain ESP-IDF, no experience needed |
| 5 | Three parts | animated videos → an AI build → the real board on camera |
| 6 | The plan | 13 modules, the plan so far; you can help shape it |
| 7 | Come build | Learn ESP32 with AI · Mair Swartz |

## 0 · Problem
| VO | Visual |
|---|---|
| q1 "Let's say you have a letterbox, and you want an LED to light up, or your phone to get a notification, when a letter comes in." | a green steel letterbox on a post (front view: arched body, `POST` nameplate, slot with a hinged flap, a door with a lock, an LED), a fence and gate behind. `LED lights up` at "LED", a phone at "phone"; at "letter" an envelope flies to the slot and slides in (the flap tips), then the LED lights and the phone buzzes: `Letterbox · A letter just arrived` |
| q2 "To do this, you need a small reed switch: a switch that closes when a magnet is near it." | close-up: a glass tube with two metal reeds, leads out of each end, `reed switch`. At "magnet" a bar magnet (N red, S blue) slides under it, the reeds snap together `magnet near → closed`, then it slides away `no magnet → open` |
| q3 "The magnet goes on the flap and the switch on the frame, so opening the flap opens the switch." | the letterbox cut away from the side, labelled `flap + magnet`, `switch`, `LED`; at "opening" the flap swings in, the magnet leaves, the reeds part: `flap open → switch open` |
| q4 "And you need an ESP32 microcontroller: a tiny computer on one chip, which reads the switch and lights the LED." | the ESP32-WROOM module drawing; `ESP32` · `microcontroller` · `a tiny computer on one chip`; the reed switch wired to IO4 (a magenta pulse at "reads"), an LED on IO2 lights at "lights" |

## 1 · Hook
| VO | Visual |
|---|---|
| k1 "Describe that in plain words, and an AI agent will write the program for you, in seconds." | right: a prompt card (amber) types `Light the LED when the letterbox flap opens.`; the agent badge (purple sparkle) spins; `main.c` fills line by line (the Basic GPIO calls: reset the pins, input with pull-up, output, `while (1)` reading the switch and setting the LED). Left: the letterbox, side view cut away: the flap with a magnet, the reed switch on the frame, the board, an LED on the front |
| k2 "And it works." | the flap swings in, an envelope slides through the slot and drops to the floor of the box, the LED lights, a green ✓ `works` |

## 2 · The goal
| VO | Visual |
|---|---|
| g1 "But the agent only knows what you asked for, not what you're aiming for." | the prompt card stays lit; beyond it, a dim dashed card the agent can't see, then fading up: `your goal: runs on a battery for months` |
| g2 "Your letterbox is out by the gate, with no power socket, so it runs on a battery, and this program drains it in days." | the letterbox by a gate, no cable; a battery beside it. A loop arrow spins on the chip (`awake · checking the flap`); the battery drains to red: `flat in days` ✗ |
| g3 "To last for months, the chip has to sleep until the flap opens. That's a whole different program." | the loop is replaced by a cycle: `sleep → flap opens → wake → light the LED → sleep` (cyan steps, a moon on *sleep*); the battery barely moves: `lasts months` ✓ |

## 3 · Why
| VO | Visual |
|---|---|
| y1 "Hi, my name is Mair Swartz." | `Mair Swartz` fades up |
| y2 "I'm the creator of Learn ESP32, a course that has taught thousands of people to program the ESP32 with ESP-IDF, Espressif's own toolkit." | a card: `CREATOR OF` **Learn ESP32**, `thousands of learners` (amber), `ESP-IDF · Espressif's own toolkit` |
| y3 "Today, more and more of that code is written by AI, and as you've just seen, AI can build the wrong thing." | the agent's sparkle, code lines filling in, `written by AI`; `✗ it can build the wrong thing` |
| y4 "So I've made a new course: Learn ESP32 with AI." | `A NEW COURSE`, then **Learn ESP32** (gradient) over **with AI** (lavender glow) |
| y5 "It brings AI into the exciting world of microcontrollers." | `AI` + `microcontrollers` |
| y6 "And it shows you how the ESP32 works, so you can tell the agent your goal, and check what it builds." | a row of three: `your goal` (amber) → `the AI agent` (purple) → `✓ you check it` (green), each lighting on its word |

## 4 · The look
| VO | Visual |
|---|---|
| l1 "Every idea is drawn and animated, one step at a time." | three real clips from the course in glass frames (PWM sawtooth, a queue, the blinking LED), gliding in one by one |
| l2 "And the code is plain ESP-IDF, in C." | the clips step back; the badge `ESP-IDF` and `in C` |
| l3 "And you don't need any experience: every new word is explained." | a large ✓ `no experience needed` |

## 5 · Three parts
| VO | Visual |
|---|---|
| p1 "Every topic is taught in three parts." | three dim cards |
| p2 "Animated videos explain the ideas." | card 1 **Theory**, with a real clip |
| p3 "An AI agent builds a real app with them." | card 2 **Build**, the VS Code still |
| p4 "And when there's something to see, the real board does it, on camera." | card 3 **On the bench**, a camera frame on a blinking LED (`REC`) |

## 6 · The plan
| VO | Visual |
|---|---|
| n1 "The plan so far has thirteen modules, each a group of videos on one topic." | 13 tiles (number, title, a still or drawing) appear along a path; label `the plan so far` |
| n2 "It starts with your first blinking LED, and runs all the way to Wi-Fi, Bluetooth and battery power." | the tiles light on their words: Basic GPIO at "LED", Wi-Fi & the internet, Bluetooth LE, Low power |
| n3 "And you can help shape it." | an amber dashed tile `your idea?` joins the path |

## 7 · Come build
| VO | Visual |
|---|---|
| c1 "Come and build with me." | **Learn ESP32 with AI**, `Mair Swartz` under it |
