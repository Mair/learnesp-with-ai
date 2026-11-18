# Course trailer: storyboard v1

- Slug `course-trailer`, composition `CourseTrailer`, output `out/promo/course-trailer.mp4`,
  about 75–80 s, 1920×1080 @ 30 fps. Captions burned in (social feeds autoplay without sound).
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
- **v1 rendered (1:35)**, 18 Nov 2026. Voicing notes: "an AI agent writes the ESP32 program"
  came out as "tracks", so k1 says "will write your ESP32 program". Whisper hears the name as
  "Mayor/Matt Swartz" and "Learned ESP32": to be checked by ear.
- Assets in `public/course-trailer/` (not in git, like the rest of `public/`): the clips and
  stills from `survey/assets/clips|thumb/`, the module drawings from `survey/assets/art/`.

| # | Scene | Job |
|---|---|---|
| 1 | Hook | plain words → an AI agent writes the program in seconds; the letterbox works ✓ |
| 2 | The goal | the agent doesn't know your goal: a battery by the gate; awake = flat in days; sleep until the flap opens = a different program |
| 3 | Why | who I am; Learn ESP32 teaches you enough to tell the agent your goal and check what it builds |
| 4 | The look | animated (real clips), plain ESP-IDF, no experience needed |
| 5 | Three parts | animated videos → an AI build → the real board on camera |
| 6 | The plan | 13 modules, the plan so far; you can help shape it |
| 7 | Come build | Learn ESP32 · learnesp32.com |

## 1 · Hook
| VO | Visual |
|---|---|
| k1 "Describe what you want in plain words, and an AI agent writes the ESP32 program for you, in seconds." | right: a prompt card (amber) types `Light the LED when the letterbox flap opens.`; the agent badge (purple sparkle) spins; `main.c` fills line by line (the Basic GPIO calls: reset the pins, input with pull-up, output, `while (1)` reading the switch and setting the LED). Left: the letterbox, side view cut away: the flap with a magnet, the reed switch on the frame, the board, an LED on the front |
| k2 "And it works." | the flap swings in, the magnet leaves the switch, the LED lights, a green ✓ `works` |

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
| y1b "And that's why I made Learn ESP32." | the title **Learn ESP32** in gradient type |
| y2 "It shows you how the ESP32 works, so you can tell the agent your goal, and check what it builds." | a row of three: `your goal` (amber) → `the AI agent` (purple) → `✓ you check it` (green), each lighting on its word |

## 4 · The look
| VO | Visual |
|---|---|
| l1 "Every idea is drawn and animated, one step at a time." | three real clips from the course in glass frames (PWM sawtooth, a queue, the blinking LED), gliding in one by one |
| l2 "The code is plain ESP-IDF, Espressif's own toolkit." | the clips step back; the badge `ESP-IDF · Espressif's own toolkit` and `in C` |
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
| c1 "Come and build with me." | **Learn ESP32** in gradient type, `learnesp32.com` under it, `Mair Swartz` small |
