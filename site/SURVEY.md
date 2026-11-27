# Course survey

Part of the website (`README.md`): the pages are in `pb_public/survey/`, sharing `pb_public/css/` and
`pb_public/assets/` with the homepage. Answers go to PocketBase (`survey_responses`).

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

Run the site (`./pocketbase serve`, see `README.md`) and open `/survey/`. Opened straight from disk,
the pages still work, but answers stay in the browser.

QA screenshots: `node site/tools/shoot.mjs` (`ONLY=a,b,c,thanks,prototypes`; `ONLY=thumbs` rewrites
`assets/shots/`). If Playwright's bundled Chromium is missing, set `CHROME=/path/to/chrome`.

## Going live

1. ~~Pick a prototype~~: **A** (18 Nov 2026), now `survey/index.html`, with the full trailer at the
   top. After a new trailer render, refresh its web copy (`README.md`, "After a new trailer render").
2. ~~Choose a backend~~: **PocketBase** (`README.md`). Every page POSTs
   `{ answers, variant, email, website }` to `/api/collections/survey_responses/records`, where
   `answers` = `{ experience, boards[], build, ratings{id: skip|nice|must} | points{id: n}, topPick,
   extras[], extraText, length, formats{id: 1–5}, message, wantsReply, email, name, variant,
   submittedAt }` (`wantsReply` is the "please write back" tick in step 05; when it's on, the
   email field is required before the form will send) and `website` is
   the honeypot. Opened from disk (`file://`), answers stay in the browser's `localStorage`.
3. Host it with the rest of the site.

## Rules the copy follows

- The topic list is shown as "the list as it stands", which can change. No promises about
  what the course will or won't include (AGENTS.md "The course is organic").
- Choices you make are drawn in **amber** (your value), structure in cyan, and so on, the same
  as the videos.
