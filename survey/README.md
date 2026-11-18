# Course survey

A static site to ask learners which topics the course should cover. It uses the video house
style (palette, type and colour meanings from `src/theme/palette.ts` and
`.pi/skills/explainer-video/STYLE.md`).

| File | What it is |
|---|---|
| `index.html` | **The survey** (prototype A, the long scroll, chosen 18 Nov 2026): the course trailer at the top, then one page; topic cards with skip / nice / must and a ★ top pick |
| `prototypes.html` | Gallery of the three prototypes (A is now `index.html`), what each asks, next steps, the image assets |
| `b-steps.html` | **B · One at a time.** Eight full-screen scenes laid out like the videos; keyboard-driven; topics rated one card at a time |
| `c-budget.html` | **C · Spend 100 points.** A points budget against a limit line; forced trade-offs give a clear ranking |
| `thanks.html` | "That's a survey." end card with a recap of the answers |
| `css/house.css` | Shared tokens, backdrop (sun, grid floor, scanlines), panels, chips, buttons |
| `js/survey.js` | The shared question data (topics, boards, extras, formats), storage and `submit()` |
| `assets/img/`, `assets/thumb/`, `assets/clips/` | Stills (1600 px), caption-free 2:1 crops, and 6 s muted loops from `out/**/*.mp4` |
| `assets/video/` | The course trailer for A (`course-trailer.mp4`, a web copy of `out/promo/course-trailer.mp4`: H.264 CRF 24, faststart) and its poster frame |
| `assets/art/*.svg` | Drawings for topics that have no video yet, in the same visual language |
| `assets/shots/` | Gallery thumbnails (made by `tools/shoot.mjs`) |
| `tools/shoot.mjs` | Playwright QA: drives each page, saves screenshots to `/tmp/survey-shots` |

## Run

Open `index.html` (the survey) directly, or serve the folder: `python3 -m http.server -d survey 8000`.

QA screenshots: `node survey/tools/shoot.mjs` (`ONLY=a,b,c,thanks,prototypes`; `ONLY=thumbs` rewrites
`assets/shots/`). If Playwright's bundled Chromium is missing, set `CHROME=/path/to/chrome`.

## Going live

1. ~~Pick a prototype~~: **A** (18 Nov 2026). After a new trailer render, refresh its web copy:
   `ffmpeg -i out/promo/course-trailer.mp4 -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart survey/assets/video/course-trailer.mp4`.
2. Set `endpoint` in `js/survey.js` to a form backend URL. Every page POSTs the same JSON:
   `{ experience, boards[], build, ratings{id: skip|nice|must} | points{id: n}, topPick, extras[], extraText, length, formats{id: 1–5}, email, variant, submittedAt }`.
   With `endpoint = null` (as now) the answers stay in the browser's `localStorage`.
3. Host the folder on any static host.

## Rules the copy follows

- The topic list is shown as "the list as it stands", which can change. No promises about
  what the course will or won't include (AGENTS.md "The course is organic").
- Choices you make are drawn in **amber** (your value), structure in cyan, and so on, the same
  as the videos.
