# Style: colour, type, shot types, layout

## Canvas

1920×1080 @ 30 fps. Every composition sits in `<Stage floor={false}>` (Backdrop + Grade, `src/Root.tsx`); every scene in `<Scene durationInFrames>` (`components/Type.tsx`), which handles the in/out transition. Dark violet backdrop, neon accents, glass panels.

## Colour carries meaning

Palette `C` in `src/theme/palette.ts`; `hexA(color, alpha)` for transparency; `GREEN = '#7dffb0'`, `RED = '#ff5470'` from `components/Explainer.tsx`. Keep each colour's meaning **across every video** — the learner reads colour before text.

| Colour | Means | PWM video uses |
|---|---|---|
| `C.cyan` | structure the hardware keeps: code, counters, clocks, steps, resolution, time axes | counter sawtooth, step ticks, code-line bar, resolution card |
| `C.magenta` | the signal on the wire and its timing: waveform, frequency, period, the peripheral | scope trace, frequency card, LEDC peripheral panel |
| `C.amber` | **your** number and its effect: the value you pass, the light, the strong highlight | duty line, LED, `your duty = 64`, strong marks |
| `C.pink` | pins | the pin card |
| `GREEN` | works · fits · done · CPU free | ✓ rows, `done()`, `CPU: FREE` |
| `RED` | wrong idea · overflow · rejected | ✗ 1.65 V, out of clock |
| `C.muted` / `C.ink` | secondary / primary text | |

For a new topic, map onto these meanings (ADC: input voltage = magenta signal; reference, steps and sample clock = cyan; the reading you get = amber).

## Type

- `FONT.sans` (Inter) for narration-like text; `FONT.mono` (JetBrains Mono) for code, numbers, axis labels.
- `Kicker` — scene title, uppercase, spaced, top centre (`Setting up the pin · ledcAttach()`).
- Explainer call line: mono 50 px. Card value 36 px bold, card title 15 px mono uppercase. Caption 32 px (36 in CodeToHardware), bottom centre.
- Live numbers: `padStart(n, '\u2007')` so digits don't jitter; `tabular-nums` in HTML.
- `GRAD_TEXT` (cyan → white → magenta → amber) only for hero moments: P·W·M, `2⁸`, the payoff line.

## Code on screen

- **Every line of code is syntax-coloured.** Whenever a video writes code out (a program panel, a call line, a snippet), colour it with `highlightC(line, { strong })` from `src/components/syntax.tsx`: keywords and `#include` purple, function names cyan, ESP-IDF capitals blue, `GPIO_NUM_n` pink (pins), strings beige, comments muted italic. The colours avoid the meaning colours: amber stays "your value" (`strong`), and green and red stay "right" and "wrong" (a wrong line is drawn all red with `{ color: RED }`). Plain white code is not allowed. `CodeLine` and the older videos predate this rule and are coloured at their next build.
- **Full ESP-IDF names, always.** Write `LEDC_LOW_SPEED_MODE`, `LEDC_CHANNEL_0`, `GPIO_MODE_OUTPUT`, never a `#define` shorthand for them (`MODE`, `CH`), so every line matches the ESP-IDF docs the learner will look up. (`#define LED GPIO_NUM_2` for *your* pin is fine — it names a wire on your board, not an API constant.)
- **Highlight the value that matters.** In each call, the argument the scene is about (the duty `128`, the time `2800`, the frequency `440`) is drawn in amber (`C.amber`, bold, tinted background) every time it appears, so it never gets lost among the long constants.
- **Long calls wrap one argument per line** in the Explainer call line rather than shrinking the font; the highlighted value stays on its own line.

## Shot types

| Shot | Component | Use for |
|---|---|---|
| **Explainer** | `Explainer` (`components/Explainer.tsx`) | one call: the line, one card per argument (leader lines, active cards lit), a stage of crossfading views — one view per idea. Pass `views: [{ at, component, active, label, accent, right }]`; each view gets `t` and draws in `VIEW_W × VIEW_H` (1544 × 510). `codeIn` delays the call line so a **context panel** (the call inside `app_main`, `freertos-tasks/Create.tsx` `MainIntro`) can show first: lines dim to 15 %, the chosen line lights (`CodeLine live`), the panel lifts away as the big line fades in. |
| **Code mutation** | `CodeAndViews` with `code` computed from `t` | "the other way to write it": the code panel's lines change on cue (`while (1) {` → `for (…) {`, a line inserted) with a `strong` mark + label on each changed line (`freertos-tasks/Fn.tsx`). The view beside it shows before → after chips (struck-through red → green). |
| **CodeToHardware** | `CodeToHardware` | code on the left, the physical result (LED / speaker) on the right, scope underneath; `beats` with token `marks`; `timescale` for slow motion |
| **Scope** | `Scope` | a rolling square wave; the right edge is "now" |
| **Marks** | `CodeLine` | underline a token and hang a short label under it, one per spoken word |
| Props | `Led`, `Speaker`, `Panel` | |

Diagram vocabulary that worked — reach for these first:
- **counter sawtooth + your value as a dashed amber line + the pin's square wave below**, with a playhead and a live LED / `pin ON` pill
- **one period zoomed** with a bracket and a ruler; **magnifier inset** for things too small to see (8 of 256 steps)
- **staircase** where a value is quantised (fade steps, 4-bit vs 8-bit bars) — the natural picture for ADC
- **✗ / ✓ side-by-side cards** for a misconception vs the truth
- **budget bars** against a limit line, overflow drawn in RED past the line
- **state card**: setting · value · meaning (e.g. what `gpio_reset_pin` leaves the pin as), rows lighting on their spoken word — plain words, not register fields
- **CPU lane**: your call as a short box, `loop()` boxes carrying on, the interrupt callback at the end

## Motion

- Every animation is a pure function of scene time `t` (`useCurrentFrame() / fps`); cues come from the timeline.
- Entrances: `ease((t - cue) / 0.4…0.6)` (house `EASE_OUT`), fading + rising 20–30 px. Glides between values 0.35 s smoothstep.
- Motion explains or it doesn't exist: no idle wobble on diagrams.
- Slow motion is always labelled with its honest factor in the panel's `right` slot: `slowed 2000×`, `slowed ~3× so you can watch it`, `real time`, `paused`. When playback is real time, say so.

## Layout rules

- **SVG text needs `fill`** — use `mono(size, color)`, which sets both `color` and `fill`; otherwise SVG text renders black.
- A label that would sit inside a plot where a line moves goes in a **legend** in the header row instead (dash sample + `your duty = 128`).
- Clamp playheads and markers to their axis (a looped fade holds at its end, not past it).
- Keep labels clear of brackets, ticks and moving lines; check stills at the extreme values (0, max, the longest number).
- Dense repeated rects: `shapeRendering="crispEdges"` (no seams). Thousands of ticks: low alpha, 1 px.
- Leave the bottom ~140 px for the caption; leave ~60 px top for the kicker.
- Anything rendered **outside `<Scene>`** (an overlay beside an `Explainer`) needs `zIndex: 11` — `Scene` is at 10 and the Backdrop's scrim sits above 0, so an un-z-indexed overlay comes out dimmed.
- One label per spot: a status strip at the bottom of a column shows *one* message chosen from the state (`past the end` / `overwritten!` / `untouched`), not a second absolutely-positioned label on top of it.
- Cards: up to 4 per Explainer (480 px apart); longer argument lists need fewer words per card.
