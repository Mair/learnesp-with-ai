# FreeRTOS semaphores: facts

Every claim on screen or in the VO, with its source. **ESP-IDF tag `v6.0.2`** (local
checkout `~/.espressif/v6.0.2/esp-idf`), FreeRTOS kernel **V10.5.1** as shipped in ESP-IDF.
Paths are relative to `components/freertos/FreeRTOS-Kernel/` unless they start with
`components/`; line numbers are v6.0.2.

**Every log line on screen is real output from a board**: the programs in `lab/main/main.c`
were built with ESP-IDF v6.0.2 for **target `esp32s3`** (all defaults: `-Og`, Picolibc, GCC
`esp-15.2.0_20251204`, `CONFIG_FREERTOS_HZ=100`) and run on an **ESP32-S3** (QFN56, revision
v0.1; boot log "ESP-IDF v6.0.2 2nd stage bootloader", "chip revision: v0.1"), flashed and read
over its USB-Serial/JTAG port (`~/.cache/semlab.sh`, not part of the repo: esptool
write-flash, reset, read the serial port for a few seconds). Raw logs: `lab/logs/v0–v6.log`;
the variants are listed at the top of `main.c`. Panels say "recorded on an ESP32-S3". Runs
repeat closely: v0 gave 38 µs then 39 µs; v1 56611 µs then 56613 µs (the on-screen logs are the
second runs).

## Course order (what the programs may use)

| Used | Taught in |
|---|---|
| `xSemaphoreTake(…, portMAX_DELAY)`, `xSemaphoreGive`, `SemaphoreHandle_t`, `freertos/semphr.h`, the mutex, `pcTaskGetName` | freertos-mutexes |
| a `volatile bool` flag polled with `vTaskDelay` | freertos-queues (try 1) |
| `gpio_reset_pin`, `gpio_set_direction(…, GPIO_MODE_OUTPUT)`, `gpio_set_level` (the "ready" LED on GPIO 2; only the work task drives it) | gpio (Basic GPIO) |
| `xTaskCreate`, `vTaskDelay(pdMS_TO_TICKS())`, `vTaskDelete(NULL)`, `ESP_LOGI` / `ESP_LOGW` | freertos-tasks, freertos-stacks-watchdog |
| busy work on `esp_timer_get_time`, `uxTaskPriorityGet`, priorities | freertos-scheduler |
| `xTaskCreatePinnedToCore` | freertos-two-cores |
| the priority inversion program, priority inheritance | freertos-priority-inversion |
| **new:** `xSemaphoreCreateBinary`, `xSemaphoreCreateCounting`, `uxSemaphoreGetCount` | this video |

## The calls

| # | Claim | Source |
|---|---|---|
| 1 | `xSemaphoreCreateBinary()` takes no arguments and returns a handle, NULL if it can't be created (no memory) | `include/freertos/semphr.h` 161 (`xQueueGenericCreate( 1, semSEMAPHORE_QUEUE_ITEM_LENGTH, queueQUEUE_TYPE_BINARY_SEMAPHORE )`), doc block above it ("@return Handle to the created semaphore, or NULL if the memory required … could not be allocated") |
| 2 | A binary semaphore **starts empty**: it must be given before it can be taken | `semphr.h` 56–60 ("binary semaphores created using xSemaphoreCreateBinary() are created in a state such that the semaphore must first be 'given' before it can be 'taken'"); real run v6 (no first give → nobody gets in) |
| 3 | A mutex starts free (the first take succeeds) | freertos-mutexes `FACTS.md` (xSemaphoreCreateMutex: "one key, starts free") |
| 4 | Any task may give a semaphore (it isn't tied to the task that took it); a mutex may only be given back by the task holding it | `semphr.h` 66–70 ("The semaphore need not be given back once obtained, so one task/interrupt can continuously 'give' the semaphore while another continuously 'takes'"); freertos-mutexes `FACTS.md` (only the holder may give: `tasks.c` assert, real run) |
| 5 | `xSemaphoreGive` never waits: on a semaphore that is already given (full) it returns `pdFALSE` (`errQUEUE_FULL` = 0) at once, and that give has no effect | `semphr.h` 428 (`xQueueGenericSend( …, NULL, semGIVE_BLOCK_TIME, … )`), 46 (`semGIVE_BLOCK_TIME` = 0); `include/freertos/projdefs.h` 64 (`errQUEUE_FULL` 0); real run v2 ("give failed (already given)") |
| 6 | `xSemaphoreTake` waits asleep until it's given (or the time limit runs out → `pdFALSE`) | freertos-mutexes `FACTS.md` (take); real run v0 (work's "waiting" → "started", no wake-ups between); v6 (3 s limit → `pdFALSE`) |
| 7 | "Binary": two states, given or not (a queue of length 1 with no data) | `semphr.h` 161 (length 1, item size `semSEMAPHORE_QUEUE_ITEM_LENGTH` 0) |
| 8 | `xSemaphoreCreateCounting(max, start)`: `max` = the most it can count to ("When the semaphore reaches this value it can no longer be 'given'"); `start` = the count it starts with; every give adds one, every take subtracts one | `semphr.h` 894–921 (doc: "Counting events … give each time an event occurs (incrementing the semaphore count value) … take … (decrementing)", "@param uxMaxCount …", "@param uxInitialCount …"); `queue.c` 894–906 (`uxMessagesWaiting = uxInitialCount`) |
| 9 | Counting events: start at 0 ("it is desirable for the initial count value to be zero") | `semphr.h` 897–904 |
| 10 | A pile of keys: start = max ("the count value indicates the number of resources available … initial count value to be equal to the maximum count value") | `semphr.h` 906–914 |
| 11 | `uxSemaphoreGetCount(sem)` returns the current count | `semphr.h` 1078 (`uxQueueMessagesWaiting`) |
| 12 | Max 0, or start > max: creation fails (assert) | `queue.c` 899–917 (not on screen) |
| 13 | A semaphore doesn't do priority inheritance; a mutex does | `semphr.h` 66–72 ("For this reason this type of semaphore does not use a priority inheritance mechanism. For an alternative that does use priority inheritance see xSemaphoreCreateMutex()"); freertos-priority-inversion `FACTS.md` (queue.c 1814–1821: inheritance only for `queueQUEUE_IS_MUTEX`); real run v5 |

## The runs (ESP32-S3)

**Try 1, a flag (v1)**: setup works ~1.24 s (`work(1234)`), logs "done", sets `setup_done`; work
checks every 100 ms.
```
I (264) sem: work: waiting for setup
I (264) sem: setup: getting things ready
I (1504) sem: setup: done
I (1564) sem: work: LED on 56613 us after setup was done (checked 13 times)
```
VO: "fifty-seven milliseconds" (56.613 ms), "thirteen times". "A little over a second" =
1.24 s (264 → 1504 ms).

**Try 2, a binary semaphore (v0)**
```
I (264) sem: work: waiting for setup
I (264) sem: setup: getting things ready
I (1504) sem: setup: done
I (1504) sem: work: LED on 39 us after setup was done
```
`done_at` is read right before the give, after setup's log line; 39 µs = give → work running → `gpio_set_level(LED, 1)` done (15 µs before the LED call was added)
→ its `esp_timer_get_time()`. VO "thirty-nine microseconds", "didn't wake up once before that"
(work has no loop; its only wait is the take).

**Five jobs, binary (v2)** and **counting, max 10 / start 0 (v3)**: jobs 20 ms apart, work
needs 100 ms per job (vTaskDelay), stops after 1 s without a give.
```
v2: job 1 give ok · work handling job 1 · job 2 give ok · jobs 3–5 "give failed (already given)"
    · work handling job 2 · "work: handled 2 jobs"
v3: all five "give ok" · work handling jobs 1–5, 100 ms apart · "work: handled 5 jobs"
```
(full lines in `timeline.ts` `LOG_JOBS_*` and the logs).

**Two keys, four tasks (v4)**: `xSemaphoreCreateCounting(2, 2)`, each task takes, logs
`uxSemaphoreGetCount`, holds 300 ms, gives.
```
I (263) sem: A: in, 1 slot(s) left
I (263) sem: B: in, 0 slot(s) left
I (563) sem: A: out
I (563) sem: B: out
I (563) sem: C: in, 0 slot(s) left
I (563) sem: D: in, 0 slot(s) left
I (863) sem: C: out
I (863) sem: D: out
```
(C prints 0 because D took the other key before C's log line ran.)

**The trap, a semaphore as a lock (v5)**: the priority inversion program (low 1, medium 2,
high 3, all on core 0) with `lock = xSemaphoreCreateBinary(); xSemaphoreGive(lock);`.
```
I (263) sem: low: took the lock
I (293) sem: medium: busy for 1000 ms
I (313) sem: high: needs the lock
I (1293) sem: medium: done
I (1313) sem: low: priority 1, giving it back
I (1313) sem: high: got it after 1004 ms
```
(On the ESP32-S3 board; the QEMU run of the flag version in freertos-priority-inversion gave
1019 ms.)

**The same program with the mutex, on this board (v7)** (the trap's comparison chart):
```
I (263) sem: low: took the lock
I (293) sem: medium: busy for 1000 ms
I (313) sem: high: needs the lock
I (333) sem: low: priority 3, giving it back
I (333) sem: high: got it after 23 ms
I (1313) sem: medium: done
```
The trap draws v7 and v5 as the priority inversion video's lanes (`timeline.ts`
`RUN_LOCK_MUTEX`, `RUN_LOCK_BINARY`: times from these logs, relative to "low: took the lock").

**No first give (v6)**: low takes with a 3 s limit.
```
I (263) sem: low: waiting for the lock
W (3263) sem: low: no lock after 3 s
```

## The pictures (v2)

The restaurant buzzer, the order-ticket rail and the car park are analogies, not claims about
FreeRTOS; each is mapped onto a fact above: buzzer = binary semaphore (one "it's ready", no
count: claims 2, 5, 7); tickets = counting events (8, 9); car park = a counting semaphore that
starts full (10, 11). The "box of tokens" model is FreeRTOS's own: a semaphore is a queue whose
items carry no data, and its count is the number of items waiting (`semphr.h` 161, 948;
`queue.c` 906; claim 11). A mutex's "free" = its one item is there when it's made
(freertos-mutexes `FACTS.md`).

## Not said (on purpose)

- Giving from an interrupt (`xSemaphoreGiveFromISR`), static creation, recursive mutexes.
- The `semphr.h` note that task notifications can replace a binary semaphore: the next video
  is task notifications; this one makes no claim about it (AGENTS.md "The course is organic").

## Review pass 3 (v4)

No program, run or number changed. Cut from the VO (the facts above still hold): the buzzer that
"can't say how many" (counting), "pressing the buzzer while it's buzzing" and the separate
"who may give" view (words). Claim 5 (`pdFALSE` on a full box) is now said in the counting scene,
on the run that shows it (v2). The trap's VO says "the three tasks from the priority inversion
video" rather than "the program": lab v5 / v7 here are that video's first program (no LED). Its
lanes are drawn with the priority inversion video's chart from this board's log timestamps
(10 ms steps; the chart says so); the 23 ms and 1004 ms are what the high task printed.

## The LED (v5)

Variants 0 and 1 now switch a "ready" LED on (GPIO 2: `gpio_reset_pin` + `gpio_set_direction` in
`app_main`, `gpio_set_level(LED, 1)` in the work task as soon as it may start), and the last log
line is `work: LED on N us after setup was done`. Both were re-run twice on the same ESP32-S3
(USB serial `F4:12:FA:E2:29:38`; the five ESP32-C5 boards on the same machine were not touched):
v0 38 µs then 39 µs, v1 56611 µs then 56613 µs with 13 checks. The VO says "fifty-seven
milliseconds" and "thirty-nine microseconds". Nothing was wired to GPIO 2 for the runs as far as
this file knows: the LED on screen lights when the log says so. Variants 2–7 are unchanged and
were not re-run (their code paths don't include the LED).
