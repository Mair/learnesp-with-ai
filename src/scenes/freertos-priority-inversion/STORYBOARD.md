# FreeRTOS priority inversion: storyboard

- **v3 (review pass 2):** the whole video reworked after a review of the v2 render.
  - **A concrete want**: a warning LED that must come on fast (the high task switches it on as
    soon as it has the lock). The low task holds the lock for 50 ms, so "the LED should wait
    50 ms at most" is the expectation the flag breaks and the mutex keeps.
  - **The medium task comes in through the kitchen**, and the kitchen ends with the mapping said
    and shown part by part (chef = CPU, pan = lock, a task chip over each order).
  - **Run first, then explain**: each try is flashed and watched in real time (log, LED,
    stopwatch), then replayed slowed down on the lanes. The fix is on screen at 2:39 (was 3:12).
  - **The kitchen's VIP sticker comes before the lanes explain inheritance**, and stays above
    them, in step; the low task's badge goes 1 → 3 → 1 on both.
  - **The rule is said**: with a mutex the longest wait is the locked part (50 ms here).
  - **The inherit scene is one line**, `uxTaskPriorityGet(NULL)`, plus "only a mutex lends".
  - **The trap's fix is a contended run**: ten 5 ms turns, the high task arrives mid-turn and
    waits 3 ms (new lab variant 3), on the lanes.
  - **Picture**: bigger type everywhere, no empty screens, the charts drawn from times the
    program measured itself (the log's stamps step in 10 ms and disagreed with the 30 ms wait),
    amber priorities in the code, both runs side by side in the payoff.
  - **Voice and sound**: "the high task / the low task / the medium task" throughout, SFX in the
    kitchen and on the real-time runs.
- **v2 (review pass):** a real-world example with animation, before the real run: **the
  kitchen**. One chef = the CPU, always cooks the most urgent order first; one big pan = the
  lock; orders = tasks (staff meal 1, big order 2, VIP 3). Rules: `SCRIPT.md` "Define every
  word, with a picture" and "Show it moving".

- Slug `freertos-priority-inversion`, composition `FreeRTOSPriorityInversion`, output
  `out/2-freertos/freertos-priority-inversion.mp4`, 6:11. After `freertos-mutexes`;
  next: semaphores. Every claim is in `FACTS.md`; every log line is a real QEMU run (`lab/`).
- Arc (`SCRIPT.md` "The problem"): want → the real-world picture → first try on the picture
  (real run, ✓/✗) → the answer on the same picture and timing (real run, ✓/✗) → the code → the
  one new line → the trap → payoff. No new calls: the answer is the mutex the learner already
  has; the new idea is what it does for priorities. `uxTaskPriorityGet` (scheduler video) makes
  it visible.
- **The picture**: a lanes chart, one lane per task (high magenta, medium purple, low blue),
  bars where a task runs, hatching where it waits for the lock, low's bar in high's colour and
  its badge reading 3 while it runs at the borrowed priority, a cyan line while low holds the
  lock, a playhead ("real time" or "slowed down", labelled). Broken axis (0–100 ms | squeezed |
  1000–1100 ms), labelled. Beside it, the warning LED with a stopwatch.
- Plain words: "lock", "locked part", "takes over the CPU", "runs at the high task's priority",
  "drops back". No kernel internals (ready lists, TCBs) on screen or in the VO.
- Whisper writes "FreeRTOS" as "FreerDiz" and spoken numbers as digits; the voice says them
  correctly. Cue words avoid "high"/"low" (Whisper has heard "Hye") and use the digits
  (`w('k1', '1')`).

| # | Scene | Take-away |
|---|---|---|
| 1 | want (0:00) | a warning LED must come on the moment it's needed → its task gets priority 3; first it reads a buffer it shares with a low task (1), behind a lock; low holds the lock 50 ms → the LED should wait 50 ms at most. Is that true? |
| 2 | kitchen (0:24) | one chef, most urgent order first; the staff meal (1) is in the only big pan; a big order (2) comes in, no pan needed, the chef switches; a VIP order (3) needs the pan and waits for the whole big order. Then: chef = CPU, pan = lock, staff meal = the low task, VIP = the high task, big order = the medium task (1 s of work, never touches the buffer) |
| 3 | flag (1:25) | Try 1, the lock built from a flag ("to see what a mutex quietly does for you"). Flash it, real time (v1): the LED stays dark a whole second, **1019 ms, not 50**. Slowed down: low takes the lock; medium takes the CPU; high needs the buffer, the flag says busy; low can't clear it until medium has run its whole second → PRIORITY INVERSION. ✓ one task in the buffer at a time ✗ 1019 ms ✗ depends on medium |
| 4 | mutex (2:26) | Try 2, the mutex (code changes on screen). Flash it, real time (v0): **30 ms**, and low printed priority 3. Kitchen: a VIP sticker on the staff meal while the VIP waits. Lanes, in step: high waits → low's badge 3, medium can't interrupt, low gives, badge 1, high gets it → PRIORITY INHERITANCE. The catch and the rule: high still waits for the locked part, so the longest wait is the locked part, 50 ms. ✓ 30 ms ✓ medium can't get in between ✗ still waits for the locked part |
| 5 | code (3:51) | the whole program (lab v0): priorities 1, 2, 3 at creation (amber); low and high take/give the one mutex, high switches the LED on; medium doesn't touch it; app_main: LED pin, mutex, three tasks on core 0. No extra call for inheritance |
| 6 | inherit (4:29) | the one line: `uxTaskPriorityGet(NULL)` = the calling task's priority right now; it printed 1 with the flag, 3 with the mutex (real lines). Only a mutex lends priorities (not a flag, not the semaphores of the next video) |
| 7 | trap (4:57) | low calls `vTaskDelay(500 ms)` inside the locked part (real, v2): it's at 3 but asleep → the LED is 470 ms late. Keep the locked part short: wait and do slow work outside it. The same 50 ms of work in ten 5 ms turns (real, v3): high arrives mid-turn → 3 ms |
| 8 | payoff (5:48) | both runs side by side: "…that's priority inversion. A mutex fixes it by lending the waiting task's priority to the holder, and that's priority inheritance." Recap; next: semaphores |

The per-line script (text, `say`, `pause`) is `VO` in `timeline.ts`; the runs' times are
`RUN_FLAG` / `RUN_MUTEX` / `RUN_SLEEP` / `RUN_SHORT` there, taken from `lab/logs/`.
