# Sound

Everything except the VO is synthesised by `scripts/lib/audio.ts` from the same timeline as the picture, so it can't drift. The build is deterministic.

## Layers and levels

| Layer | Level | Notes |
|---|---|---|
| VO | speech RMS −20 dBFS | `voiceover()` levels it and fit-checks every line against the next line and its scene end |
| Music | `level(music, -30, …)`, ducked to 40 % under VO (`talkingEnvelope`) | `pad()`: a minor chord bed (C3·E3·A3 over A2), low-passed 1.4 kHz; cut dead ~0.15 s before the payoff, then resolve to the major chord under the payoff line. |
| SFX | as below | `sfx(T)` |
| Sonification / literal tones | −26 to −27 dBFS on their reference window | `pulse()` |
| Master | −16 LUFS, −1.5 dBTP, stereo | `master()` |

## SFX vocabulary

Cue every SFX from the same timeline value as the visual it belongs to.

| Call | When |
|---|---|
| `tick(t)` (2350 Hz, 0.12–0.16) | a code line runs |
| `tick(t, 2600 + 250·i, 0.08)` | argument card *i* lands |
| `tick(t, 2000, 0.09)` | a new view crossfades in |
| `tick(t, 3100, 0.05)` | a mark / label / bracket appears |
| `tick(t, 2400–2800, 0.06–0.07)` | a term of an equation / a row appears |
| `thump(t, 0.18–0.3)` | the key moment of a beat (≤ 1–2 per view); 0.45 on the payoff |
| `clack(t, 0.14–0.2)` | something latches: a value committed, a switch closing, a line dropping into place |
| `buzz(t, 0.07–0.09)` | a wrong idea rejected (✗ 1.65 V, out of clock) |
| `blip(t, 660, 990, 0.06–0.08)` | it worked: steady, done(), CPU free |

## When sound may carry pitch

Pitch is reserved for scenes where **sound is the subject** (the speaker scene), plus short deliberate literal demos (one real second of 1 kHz on "a thousand times a second"). Under narration that explains a visual, sonification is **clicks only**:

- Clicks are `pulse()` edges at the on-screen rate, phase-locked to what's drawn: `pulse()` restarts at phase 0 (= high) when a voice returns from `null`, so start the voice on the exact time the trace starts.
- When the visual speeds up until the blinks fuse, the clicks fade out with it — multiply the gain by `1 - fusion(apparentHz)` (`components/pwm.ts`) and return `null` when it's ~0. No sustained drone under VO.
- Leave each sonification layer `level()`-ed against a window where it's steady, then duck it 30 % under VO.

## Checking

`ffmpeg -hide_banner -ss A -to B -i out/<section>/<slug>-stems/<layer>.wav -af volumedetect -f null -` over the window in question: silence reads −91 dB. After any refactor of an audio script, compare `md5sum` of the stems before and after.

## Narrating in a cloned voice (Chatterbox)

A timeline's `VOICE` is an edge-tts voice name, or `chatterbox:<name>` for a voice cloned from a
recording. `voices/<name>/voice.json` holds the settings (`model`: `turbo` or `original`, `seed`; `cfg` and
`exaggeration` for the original model only) and names
the reference recording beside it; the recording is in git, so a fresh clone can voice lines
straight away. `chatterbox:mair` is the course author's own voice, on the Turbo model: the original
model pulled his South African accent towards American, and the multilingual one read "LED" as "lead".
Its recording is `ref-2.wav` (18 Nov 2026, 35.6 s, natural talk about the course); the first one,
`ref.wav`, is kept for comparison.

- **Re-recording the voice:** save the new take under a **new file name** and point `voice.json`
  at it. The cache key holds the recording's path, not its sound, so a take recorded over the old
  file keeps playing the old clips. Trim the silence and noise after the last word. Before
  switching, voice a few real lines from a timeline (with their `say` spellings) in both
  recordings and listen; a made-up test sentence can come out garbled when real lines don't.

- **On the MacBook (M1 Pro, no CUDA)** Chatterbox runs on the CPU, about 4.5 s of compute per
  second of speech (≈ 6.5 GB RAM); MPS was slower. Run nothing heavy beside it (a QEMU build in
  parallel was followed by a NaN clip, "Audio buffer is not finite everywhere"); the script now
  retries such a line with the next seeds and names it.
- If a re-worded line breaks its cue (`cue: no "<word>"`), `vo-plan` can't load the timeline to
  re-voice it: point that cue at `at(id)` for the run, then put the `w()` back.
- Chatterbox runs locally on the GPU from its own Python environment: `uv venv
  ~/.cache/chatterbox-env --python 3.11`, then `uv pip install chatterbox-tts "setuptools<81"`
  into it (or point `$CHATTERBOX_PYTHON` at another one). The first run downloads the model.
- `vo-plan.ts`, `vo.ts` and every audio build voice all missing lines in one batch before they
  need them; clips are cached in `.cache/vo` like the edge-tts ones, keyed on the voice's
  settings as well, so changing a setting re-voices every line.
- Switching a video: change `VOICE`, re-run `vo-plan.ts` (every time moves), then the audio
  build and the render. The `say` spellings were tuned for the edge-tts voice ("X semaphore
  take", "P D false"): check the transcript again, line by line.
- Word timings (`clipWords` in `scripts/lib/audio.ts`) use medium.en with 0.5 s of silence in
  front of each clip. A Chatterbox clip starts talking at 0.00, and small.en dropped its first
  words ("Step four is the big one", "Pick GitHub"), which broke cues. Cues still have to use the
  word Whisper writes ("0" for "zero", "weights" for "waits").
- Check every line against its script: the clone can drop a word ("and take takes one out" came
  out as "and takes one out") or blur one ("checks" heard as "ticks"). Give the line a `say`
  that puts the word in its own beat ("Give, puts a token into the box. And take, takes one out.").
  Before deciding a word is missing, check the clip with medium.en on its own: on a whole video,
  Whisper can skip a few seconds that are really there.
- The same seed gave the same clip twice on one machine; another machine or another torch may
  not, so treat `.cache/vo` as the record of what was timed.
- If another program holds the GPU (the `voxtype` dictation daemon takes 3.4 GB), it runs out of
  memory; `CUDA_VISIBLE_DEVICES=""` runs it on the CPU instead, slower but fine for a few lines.
- Never run it alongside a three.js render on the GPU: the card ran out of memory once and the
  machine locked. Every clip carries Resemble's inaudible watermark.
