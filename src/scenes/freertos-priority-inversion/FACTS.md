# FreeRTOS priority inversion: facts

Every claim on screen or in the VO, with its source. **ESP-IDF tag `v6.0.2`** (local
checkout `~/.espressif/v6.0.2/esp-idf`), FreeRTOS kernel **V10.5.1** as shipped in ESP-IDF
(`include/freertos/task.h` 62; SMP, two cores on the ESP32). Paths are relative to
`components/freertos/FreeRTOS-Kernel/` unless they start with `components/`; line numbers
are v6.0.2.

**Every log line on screen is real output**: the program in `lab/main/main.c` was built
with ESP-IDF v6.0.2 (target `esp32`, all defaults: `-Og`, Picolibc, GCC
`esp-15.2.0_20251204`, `CONFIG_FREERTOS_HZ` 100) and run in Espressif's QEMU
(`qemu-xtensa esp_develop_9.2.2_20250817`, machine `esp32`). Raw logs: `lab/logs/v0–v3.log`;
the variants are listed at the top of `main.c`. All three tasks are pinned to core 0, so the
load is one core (QEMU runs single-core busy loads faithfully; it's two-core busy loads it
can't, see freertos-scheduler `FACTS.md`). QEMU's clock is not a board's: **a board's times
differ a little**; the panels say "recorded in QEMU".

**v3 of this video (review pass 2, this file's "Review pass 2" section)** re-ran every variant:
the program now switches a warning LED on (GPIO 2), the last log line is `high: LED on after
N ms`, and variant 3 is new (short locked parts). The numbers below are from those runs.

## Course order (what the program may use)

| Used | Taught in |
|---|---|
| `xTaskCreatePinnedToCore`, core 0 | freertos-two-cores |
| priorities, "higher runs first", `uxTaskPriorityGet` | freertos-scheduler |
| busy work on `esp_timer_get_time` | freertos-scheduler (`work_task`) |
| `xSemaphoreCreateMutex`, `xSemaphoreTake(…, portMAX_DELAY)`, `xSemaphoreGive`, `SemaphoreHandle_t` | freertos-mutexes |
| `vTaskDelay(pdMS_TO_TICKS(ms))`, `vTaskDelete(NULL)`, `ESP_LOGI` | freertos-tasks |
| a `volatile bool` flag | freertos-queues (try 1, the shared flag) |
| `gpio_reset_pin`, `gpio_set_direction(…, GPIO_MODE_OUTPUT)`, `gpio_set_level` (the warning LED, GPIO 2; only the high task drives it) | gpio (Basic GPIO) |

`work(ms)` (lab `main.c`): `ms` times "busy-wait 1 ms on `esp_timer_get_time()`", so a task
that is pre-empted mid-way still owes the rest of its work (a single 50 ms wall-clock wait
would finish "for free" while the task wasn't running). On screen it's named, with a one-line
note; it's the scheduler video's busy loop in 1 ms steps.

## Priority inheritance: what FreeRTOS does

| # | Claim | Source |
|---|---|---|
| 1 | A task that blocks on a **mutex** makes the holder inherit its priority, if the holder's is lower | `queue.c` 1817–1821 (`xQueueSemaphoreTake`: "If this is a mutex, make the holder inherit our priority, then block": `if( pxQueue->uxQueueType == queueQUEUE_IS_MUTEX ) xInheritanceOccurred = xTaskPriorityInherit( … xMutexHolder )`); `tasks.c` 5061 (`if( pxMutexHolderTCB->uxPriority < pxCurrentTCBs[ xCurCoreID ]->uxPriority )` → the holder is moved to the waiter's priority) |
| 2 | When the holder gives the mutex back, it drops to its own (base) priority | `queue.c` 2466–2469 (give on a mutex → `xTaskPriorityDisinherit`); `tasks.c` 5184 (`pxTCB->uxPriority = pxTCB->uxBasePriority`, "only disinherit if no other mutexes are held", 5164) |
| 3 | If the waiter times out instead, the holder's priority is lowered again | `queue.c` 1842 / 1945 `vTaskPriorityDisinheritAfterTimeout`, `tasks.c` 5228 (not on screen) |
| 4 | Mutexes do this; binary semaphores don't ("does not use a priority inheritance mechanism") | `semphr.h` 66–72 (xSemaphoreCreateBinary: "…For this reason this type of semaphore does not use a priority inheritance mechanism. For an alternative that does use priority inheritance see xSemaphoreCreateMutex()"); `semphr.h` 643 (xSemaphoreCreateMutex: "This type of semaphore uses a priority inheritance mechanism") |
| 5 | A flag is plain memory: no kernel object, nothing to lend priorities | C semantics; the flag version's log prints `priority 1` (v1) |
| 6 | `uxTaskPriorityGet(NULL)` returns the calling task's **current** priority, inherited or not (the base one is separate) | `tasks.c` 1723–1735 (`pxTCB = prvGetTCBFromHandle( xTask ); uxReturn = pxTCB->uxPriority;` with the comment "If null is passed in here then it is the priority of the task that called uxTaskPriorityGet()"); base priority is `uxBasePriority` |
| 7 | Nothing to switch on: `configUSE_MUTEXES` is 1 in ESP-IDF | `components/freertos/config/include/freertos/FreeRTOSConfig.h` 104 |
| 8 | Inheritance can't make a task that is asleep finish sooner: it only changes who gets the CPU when the holder is ready | follows from 1 (it changes `uxPriority`, i.e. scheduling order); real run v2 (low sleeps 500 ms holding it at priority 3 → high waits 470 ms) |
| 9 | With a mutex, on one core, the longest the high task can wait is the holder's locked part (here `work(50)`, 50 ms of the low task's running time), however long the medium task runs | follows from 1 and 2: while high waits, the holder runs at high's priority, so medium (2) can't take the CPU from it; it gives the mutex after at most the rest of its locked part. Holds as long as the holder doesn't block inside the locked part (claim 8, the trap) and nothing at high's priority or above takes the CPU. Real runs: v0 30 ms (≤ 50), v3 3 ms (≤ 5), v2 470 ms (a 500 ms locked part) |

## The runs (QEMU)

`vTaskDelay(pdMS_TO_TICKS(20/30))` = 2 / 3 ticks at 100 Hz. Every variant was run 5 times
after the final build, on top of 6–12 earlier runs of the same code (3 of them the trace build
below); the log kept in `lab/logs/` is one of the final five, with the most common value. The
desktop was in use during the runs, which is where the 1 ms spreads come from.

**Try 1, a flag (v1, `lab/logs/v1.log`)**: 1019 ms in 9 of 11 runs, 1020 ms in 2.
```
I (1553) inv: low: took the lock
I (1583) inv: medium: busy for 1000 ms
I (1603) inv: high: needs the lock
I (2583) inv: medium: done
I (2613) inv: low: priority 1, giving it back
I (2623) inv: high: LED on after 1019 ms
```
Medium (2) pre-empts low (1); high (3) polls the flag every 10 ms; low can't run until medium
is done; low finishes; high gets it at its next poll → 1019 ms (high's own
`esp_timer_get_time` measurement, which now ends after `gpio_set_level(LED, 1)`). VO: "a whole
second late … one thousand and nineteen milliseconds, not fifty".

**Try 2, the mutex (v0, `lab/logs/v0.log`)**: 28–31 ms over 17 runs (29 or 30 in 13 of them; the
run kept printed 30). VO: "thirty milliseconds"; the chart's wait is 42 → 72 ms.
```
I (1573) inv: low: took the lock
I (1603) inv: medium: busy for 1000 ms
I (1623) inv: high: needs the lock
I (1643) inv: low: priority 3, giving it back
I (1653) inv: high: LED on after 30 ms
I (2633) inv: medium: done
```
High blocked on the mutex; low ran the rest of its `work(50)` at priority 3 (it prints 3), gave
the mutex, high got it. The two last stamps differ by one tick only because the give falls right
on a tick boundary (the trace below: give at +72.4 ms, high has it at +72.9 ms).

**The trap (v2, `lab/logs/v2.log`)**: low calls `vTaskDelay(pdMS_TO_TICKS(500))` while holding
the mutex. 470 ms in 10 of 11 runs, 471 ms in 1.
```
I (1536) inv: low: took the lock
I (1556) inv: medium: busy for 1000 ms
I (1566) inv: high: needs the lock
I (2036) inv: low: priority 3, giving it back
I (2036) inv: high: LED on after 470 ms
I (2556) inv: medium: done
```

**Short locked parts (v3, `lab/logs/v3.log`)**: the same 50 ms of work as ten turns of
`take; work(5); give`. Over 17 runs high waited 3 ms (9 runs), 4 ms (5) or 0 ms (3): it depends
on how much of its 5 ms turn low has left when high wakes (in the 0 ms runs, under 1 ms: the
trace of one shows high did wait, 0.8 ms). Never more than 5. The video shows a 3 ms run and
says "just three milliseconds"; the LED card says "5 ms at most".
```
I (1543) inv: low: ten short turns
I (1573) inv: medium: busy for 1000 ms
I (1593) inv: high: needs the lock
I (1593) inv: high: LED on after 3 ms
I (2573) inv: medium: done
I (2603) inv: low: done
```
The earlier "5 ms inside → 0 ms" run (low finished before anyone woke, so nobody met the lock)
is **cut**: it showed no waiting at all, not a short wait.

### Where the bars are (the trace build)

The log's timestamps step in 10 ms (the tick), and in QEMU the tick clock and
`esp_timer_get_time` drift apart while a task busy-waits (medium's "20 ms" delay shows as +30 on
the stamps). So the lanes charts are **not** drawn from the stamps. `main.c` built with
`-DLAB_TRACE=1` records `esp_timer_get_time()` at each key moment (the `MARK`s, which compile to
nothing in the builds above) and prints them 3 s later from an idle-priority task
(`lab/logs/trace-v0–v3.log`). Microseconds after the low task's first log line:

| run | medium wakes | high wakes | low gives | high has it | medium done | low done |
|---|---|---|---|---|---|---|
| trace-v1 (flag, 1019 ms) | 22 410 | 42 261 | 1 055 089 | 1 062 251 | 1 026 254 | |
| trace-v0 (mutex, 30 ms) | 22 816 | 42 574 | 72 431 | 72 855 | 1 056 315 | |
| trace-v2 (sleep, 470 ms) | 12 804 | 22 621 | 492 877 | 493 207 | 1 016 305 | |
| trace-v3 (short turns, 3 ms) | 22 885 | 42 712 | | 46 558 | 1 029 711 | 1 055 005 |

`timeline.ts` `RUN_FLAG` / `RUN_MUTEX` / `RUN_SLEEP` / `RUN_SHORT` are these, rounded to 1 ms
(three trace runs of v0, v1 and v2 agreed within 1.5 ms; in v3 the wake times did, and high's wait was 4.8, 3.8 and 0.8 ms). They add up: in v0 low works 23 ms, then
30 ms more at priority 3 (its 50 ms of work plus two log lines). The charts say "times measured
in the run (QEMU)". High's short run after it gets the lock is drawn as 13 ms (it only switches
the LED on, logs and gives back). In v3 the first four turns are drawn as 0–5–10–15–20 ms and the
fifth is the one high interrupts (23 ms of work = four turns and a bit); the other five follow
medium (1030 → 1055 ms).

**Real time on screen**: in the flag and mutex scenes the log lines, the LED and the stopwatch
first play at the run's own speed (1 ms of the run per ms of video, from the trace times), and
the panels say "real time". The stepped replays say "slowed down".

## The kitchen (v2)

An analogy, not a FreeRTOS claim; each part maps onto a fact above. One chef who always
cooks the most urgent order first = one core whose scheduler runs the highest-priority ready
task (freertos-scheduler `FACTS.md`; all three tasks are pinned to core 0). The one big pan =
the lock. The VIP waiting for the big order = high waiting behind medium (run v1). The VIP
sticker on the staff meal while the VIP waits = priority inheritance (claims 1–2; run v0,
"low: priority 3").

## The want and the LED (review pass 2)

- "The low task only holds the lock for fifty milliseconds, so the LED should never have to wait
  longer than that": the low task's locked part is `work(50)` (`lab/main/main.c`); the
  expectation is the one a mutex then meets (claim 9) and a flag doesn't (run v1).
- The LED: `gpio_reset_pin(LED)`, `gpio_set_direction(LED, GPIO_MODE_OUTPUT)` in `app_main`,
  `gpio_set_level(LED, 1)` in the high task once it has the lock (the gpio video's calls; its
  `FACTS.md`). QEMU has no LED: the LED on screen lights at the moment the log says
  (`high: LED on after N ms`, trace "high has it"), and the stopwatch beside it counts from
  "high wakes" to that moment and stops on the printed N.
- Kitchen mapping said in the VO: chef = the CPU (all three tasks pinned to core 0), big pan =
  the lock, staff meal = the low task, VIP order = the high task, big order = the medium task.

## Chart

The lanes chart is drawn from the trace times above (`timeline.ts` `RUN_*`). The axis is broken
(0–100 ms, a squeezed 100–1000, 1000–1100) and says so on screen ("900 ms squeezed"); the
short-turns chart gives the first 100 ms more width (`AXIS_WIDE`) so a 5 ms turn can be seen.
The low task's badge reads 3 (magenta, "borrowed") exactly while its bar is the boosted one.

## Not said (on purpose)

- Nested mutexes (a holder keeps the boost until it has given back **all** its mutexes,
  `tasks.c` 5164) and the timeout case (claim 3): true, not needed to use a mutex.
- The Mars Pathfinder story: no primary source read for this video.
- Two cores: with medium on core 1 the flag version wouldn't invert here; the video pins all
  three to core 0 and says so ("so they really do take turns on one CPU").

## Review pass 2 (what changed, and what was cut)

- Cut: the abstract want (three tasks and a buffer, 33 s) → a warning LED (24 s); the medium task
  now comes in through the kitchen. Cut: the inherit scene's two rule cards (they repeated the
  mutex scene). Cut: the "5 ms → 0 ms" run (see above). Their facts above still hold.
- New on screen: the LED and stopwatch, the real-time passes, the measured chart positions, the
  rule "the longest wait is the locked part" (claim 9), the short-turns run (v3).
- The semaphores video's trap scene uses this video's `Lanes` chart (with its own board data).
