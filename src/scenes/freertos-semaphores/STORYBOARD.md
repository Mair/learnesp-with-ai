# FreeRTOS semaphores: storyboard

- **v5:** a concrete want. "Let's say you want an LED to come on the moment your program is
  ready": the work task switches a ready LED on (GPIO 2) as soon as it may start. Variants 0
  and 1 re-run on the S3: the flag is 57 ms late with 13 checks, the semaphore 39 µs. The LED
  is on screen beside the timeline in the want, flag and binary scenes, and in the code.

- **v4 (review pass 3):** tightened and enlarged after a review of the v3 render; the programs
  and the board logs are unchanged (no new runs). 6:48 (was 7:21); with v5's LED lines 6:54: want 0:00 ·
  flag 0:20 · binary 0:57 · words 1:58 · code 2:44 · counting 3:14 · keys 4:21 · trap 5:20 · payoff 6:28.
  - **Voice**: "the setup task" / "the work task" / "the low task" … instead of bare task names.
  - **Shorter**: the words scene is two views instead of four (the box; binary semaphore next to
    mutex: what's inside at the start, who may give); "a give on a full box is lost" moved to
    where it happens (counting, with `pdFALSE`); the second buzzer analogy is cut.
  - **No empty screens**: the want shows both tasks and the timeline you want from the first
    line; the car park and the trap's pictures are there before the VO gets to them; the payoff
    line is said over three boxes (tokens · binary · counting).
  - **Bigger type** in the code, the logs and the strips; the trap's lanes are the priority
    inversion video's current chart (the low task's badge reads 3 while it is raised), and the
    VO calls them "the three tasks from the priority inversion video" (that video's program now
    also drives an LED, which the runs here don't have).

- **v3 (review pass):** the car park now moves (cars drive through the gate into a space and
  out again, the barrier lifts, tokens fly between the box and the cars; a grey-car demo plays
  the idea first, then A–D replay the board run); "A and B" said as "task A and task B";
  the trap is two animated lanes charts from this board (mutex 23 ms, binary semaphore
  1004 ms, lab v7 / v5) instead of text, and an empty box with a sleeping task for "no first
  give". New rule: `SCRIPT.md` "Show it moving".

- **v2 (review pass, 2026-11-11):** "the mutex starts free / the semaphore starts empty" was
  never defined, and the two words couldn't be compared; terms must be defined for people new
  to all of it (now a rule: `SCRIPT.md` "Define every word, with a picture"). Rebuilt around one
  model, **a semaphore is a box of tokens** (give puts one in, take takes one out and waits,
  asleep, while the box is empty), with a real-world example and graphic for each idea:
  the **restaurant buzzer** (binary: the kitchen = setup gives, you = work take); a new
  **words** scene before the code (the box; binary holds 1 and starts with 0 = empty; a mutex
  starts with its key inside = what "free" meant; any task gives; a give on a full box is lost,
  the buzzer pressed while buzzing); **order tickets on a rail** (counting events) and the
  buzzer that can't say how many; a **car park with two spaces** (a counting semaphore that
  starts full: one token per free space, take = drive in, give = drive out). The table below is
  v1 with the scene list updated; `VO` in `timeline.ts` is the script as built (≈ 7:00).

- Slug `freertos-semaphores`, composition `FreeRTOSSemaphores`, output
  `out/2-freertos/freertos-semaphores.mp4`, about 5⅓ min. After `freertos-priority-inversion`;
  next: task notifications. Every claim is in `FACTS.md`; every log line is a real run **on an
  ESP32-S3 board** (`lab/`), the first video whose logs come from the board, not QEMU.
- Arc (`SCRIPT.md` "The problem"): want → first try on the picture (real, ✓/✗) → the answer on
  the same picture (real, ✓/✗) → the code → what's different from a mutex → the second knob
  (counting) → its second use (keys) → trap (a semaphore as a lock) → payoff.
- **Two sides**: the giver (setup / jobs, pink) on the left, the taker (work, blue) on the
  right, the semaphore (cyan) in the middle. A strip under them shows setup's work and work's
  checks (flag) or sleep (semaphore) on the same 0–1700 ms line.
- No promises about the course (`AGENTS.md`): no "later you'll give from an interrupt"; the
  only forward reference is "Next up: task notifications".
- Voice: "a counting semaphore" came out as "accounting semaphore"; the VO says "the counting
  kind" / "counting semaphores" instead. Whisper writes spoken numbers as digits, so cue words
  are `'57'`, `'13'`, `'15'`, `'10'`.

| # | Scene | Take-away |
|---|---|---|
| 1 | want | work must wait until setup says go (setup takes ~1.2 s), and start straight away |
| 2 | flag | Try 1, a flag checked every 100 ms (real, v1): **57 ms late, 13 checks**. ✓ waits ✗ late ✗ wake-ups; no good setting |
| 3 | binary | Try 2, setup gives, work takes, asleep until then (real, v0): **15 µs**, no wake-ups → BINARY SEMAPHORE (given / not given). ✗ remembers one give |
| 4 | words | a semaphore = a box of tokens; give / take / empty defined; binary: holds 1, starts with 0 (empty); mutex: starts with its key inside (free); any task gives; full box → give lost (pdFALSE) |
| 5 | code | setup_task gives, work_task takes (portMAX_DELAY), app_main makes it with xSemaphoreCreateBinary (no arguments, a handle or NULL) before the tasks |
| 6 | counting | 5 jobs 20 ms apart, 100 ms each (real, v2/v3): binary **2 of 5** (gives 3–5 lost); xSemaphoreCreateCounting(10, 0): give +1, take −1 → **5 of 5** |
| 7 | keys | xSemaphoreCreateCounting(2, 2) = two keys (a mutex is one); A, B in, C, D wait asleep, then in (real, v4); uxSemaphoreGetCount: 1 after A, 0 after B |
| 8 | trap | a binary semaphore as the lock in the priority inversion program (real, v5): high waited **1004 ms**, low stayed at 1 (no inheritance); no first give (v6): nobody gets in. Guard → mutex; signal / count → semaphore |
| 9 | payoff | "…That's a semaphore." Recap; next: task notifications |

The per-line script is `VO` in `timeline.ts`; the runs are `LOG_*` there, from `lab/logs/`.
