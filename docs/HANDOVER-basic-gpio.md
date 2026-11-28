# Handover: Basic GPIO, review pass + build plan (28 Nov 2026)

> **Update, same evening:** the voice recordings are now in git, so the three theory videos were
> voiced in `chatterbox:mair` (CPU; MPS was slower), re-timed, rendered and transcript-checked **on
> the MacBook**: `out/1-basic-gpio/0-basic-gpio-intro.mp4` (3:00), `1-gpio.mp4` (8:50),
> `2-gpio-input.mp4` (7:44). The gpio-input lab variant 2 was re-run in QEMU (ESP-IDF v6.1):
> `presses: 1`. **Only the build video (the take) still needs the Linux PC**; the steps for the three
> theory videos below are kept for reference (re-run them only after a script change).

Done on the MacBook (fresh clone: no voice reference, no GPU, no `out/`, ESP-IDF v6.1 only).
Everything below needs the **Linux PC** (`voices/mair/ref-2.wav`, Chatterbox env, v6.0.2, QEMU,
Xvfb, the ESP32-S3 board). Full per-video reports, with every finding and every changed line, are
at the top of each `src/scenes/<slug>/STORYBOARD.md`.

## What changed (source only, nothing voiced or rendered)

| Video | Status | Length (edge-tts plan) |
|---|---|---|
| `basic-gpio-intro` | v2 source, `VOICE = chatterbox:mair`, `NUMBER = 0` | ~3:06 (was 1:40) |
| `gpio` | v4 source, `VOICE = chatterbox:mair`, `NUMBER = 1` | ~9:13 (was 6:35) |
| `gpio-input` | v4 source, `VOICE = chatterbox:mair`, `NUMBER = 2` | ~8:01 (was 6:26) |
| `basic-gpio-build` | planned: STORYBOARD, FACTS, lab, draft take | ~5½–6½ min est. |

Shared: `src/components/Explainer.tsx` call line is now syntax-coloured (`highlightC`). This changes
the look of every Explainer video at its next render (pwm, gpio-interrupts, freertos-*, chips-and-boards).
`package.json`: numbered render paths for the three videos, three `basic-gpio-build` scripts.

**The generated `VO_AT / SCENE_DUR / VO_WORDS` blocks still hold edge-tts timings.** Re-plan first.

## Run on the Linux PC, in order

```bash
git pull && git status                    # clean
ls voices/mair/ref-2.wav                  # must exist
export PATH="$HOME/.local/bin:$PATH"      # edge-tts / uv as usual

# --- gpio-input: lab re-run first (printf replaced ESP_LOGI) ---
cd src/scenes/gpio-input/lab && eval "$(bash -c 'source ~/.espressif/tools/activate_idf_v6.0.2.sh >/dev/null 2>&1 </dev/null; export -p')"
idf.py -B /tmp/gilab/v2 -DLAB_VARIANT=2 build   # then merge-bin + qemu as in the explainer skill step 1b
#   → if it prints `presses: 1`, save lab/logs/v2.log, quote it in FACTS.md, and drop
#     "(lab re-run pending)" from the panel label in Count.tsx (and the LOG_PRESS comment)
cd -

# --- each of the three videos (one at a time: Chatterbox and Remotion both want the GPU / RAM) ---
for s in basic-gpio-intro gpio gpio-input; do
  node --disable-warning=ExperimentalWarning scripts/vo-plan.ts $s   # voices in chatterbox:mair, re-times
  # if timeline.ts throws `cue: no "<word>"`, change that w(id, word) to the word on the sheet, re-run
done
npx tsc --noEmit
npm run stills -- GPIO …  /  GPIOInput …  /  BasicGPIOIntro …        # busy moments of every scene
npm run basic-gpio-intro && npm run gpio && npm run gpio-input        # audio + render, numbered paths
# transcribe each render (faster-whisper medium.en) and compare with VO line by line
```

Listen-checks flagged by the agents (heard wrongly on edge-tts or known clone issues):
- gpio: "Free R-TOS" (y1, y2, y4), "G P I O two", "G P I O set level" (heard "GPI offset level"),
  "Wroom", "I O two", "kilo-ohm", "E S P error invalid arg"; dropped words in the long lines
  c4, s5, s6, d3, y5.
- gpio-input: "pin" heard as "pen" (d2b, e5), "bounce" as "balance" (e5), "GPIO get level" split.
- basic-gpio-intro: g3c "Volts measure" ("Both measure"), m3 "GPIO", m5 "real board"
  ("railboard"), n3 "ESP-IDF", "VS Code".

## basic-gpio-build (the take)

See `src/scenes/basic-gpio-build/STORYBOARD.md` and the take's header. Summary:
1. Bench: LED + 220 Ω on GPIO 2, button GPIO 18 → GND, on the ESP32-S3.
2. Pi signed in inside the take's home (`PI_AUTH=<auth.json>` or `capture/.devhome-pi/.pi/agent/auth.json`).
3. Dev runs: `STOP_AT=pi-up BOARD=/dev/ttyACM0 npm run basic-gpio-build:take`, then
   `STOP_AT=p1-done`, `STOP_AT=pi-tab-click`; fix the 9 `TODO(linux)` comments on the way.
4. Full take (~8 min); press the button 4× when the console asks; film it for the bench clip.
5. Diff Pi's code (`take.json` `mainc1/2`) against `lab/main/main_step1.c` / `main.c`; re-word the
   walk-through lines to the code Pi actually wrote; fill in w3/w4 (Pi's summaries) and r1b.
6. Timeline (copy `install-pi`), `vo-plan` in `chatterbox:mair`, composition + audio script,
   stills, `npm run basic-gpio-build`, transcribe-check, update `COURSE-STATUS.md`.

## Decisions for the author (one recommendation each)

1. **gpio length (9:13):** fold scene 9 "second knob: current" (46 s) into a short on-screen note
   in the circuit scene, and keep every definition.
2. **gpio-input:** cut the GPIO 34 pull-up trap (u5, ~15 s) and keep it in FACTS.md; c2 already
   says GPIO 34–39 have no pull-up.
3. **basic-gpio-intro (~3 min, guide is 1½–2½):** keep it for this render and judge by ear.
4. **basic-gpio-build:** start from an empty project made off camera, and have the VO say so.
5. **gpio-input's "Next up":** it says "Core skills", following `AGENTS.md` (the build video
   isn't in the numbered course list). If the build should be the next-up, change x2 to
   "Next up: building it with an AI agent" before voicing.
6. **Shared kit (optional):** `intro/kit.tsx` `Bench` could take a `showGpio` prop and larger part
   labels; `intro/vignettes.tsx` `ButtonLed` still prints an `ESP_LOGI` line (now unused).
