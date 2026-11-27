# Learn ESP32 with AI: the website

One program, [PocketBase](https://pocketbase.io), serves the pages and stores the data.

| Path | What |
|---|---|
| `pb_public/index.html` | the site: one page (hero and trailer, why, how, about, then the survey: about you, topics, anything missing, how you learn, over to you, send). On top of the house style `css/house.css`: `css/home.css` + `js/home.js` for the page, `css/survey.css` + `js/survey-form.js` for the survey, `js/survey.js` for the survey's data and sending |
| `survey-prototypes/` | the old survey prototypes B and C and their gallery, not served (they expect the old `/survey/` layout) |
| `pb_public/assets/` | the trailer and its poster (`video/`), stills, clips and drawings from the videos |
| `pb_migrations/` | the database tables, in code: `subscribers` (the waitlist) and `survey_responses` |
| `pb_hooks/forms.pb.js` | honeypot, email clean-up, quiet duplicates for the public forms |
| `pb_hooks/redirects.pb.js` | the old survey addresses (`/survey/…`) go to `/#survey` |
| `pb_hooks/cache.pb.js` | pages, CSS and JS sent with `Cache-Control: no-cache`, so a deploy shows at once (bump the `?v=` on the CSS/JS links too) |
| `tools/shoot.mjs` | Playwright screenshots of the old survey pages (expects the old layout) |
| `SURVEY.md` | notes on the survey prototypes |
| `email/` | Listmonk campaign template and campaigns in the house style (`email/README.md`); their images are in `pb_public/assets/email/` |
| `setup.sh` | downloads PocketBase (not in git) |

## Run it

```bash
cd site
./setup.sh                       # once: downloads PocketBase
./pocketbase serve               # http://127.0.0.1:8090 (site), /_/ (dashboard)
```

The first `serve` applies the migrations and prints a link to create your admin
("superuser") account. Or: `./pocketbase superuser upsert you@example.com <password>`.

## The data

Both tables are **write-only for the public**: anyone can add a row, only a superuser can read
one. Read them in the dashboard (`/_/` → Collections), where each table exports to CSV.

| Table | Fields |
|---|---|
| `subscribers` | `email` (unique, lower-cased), `source` (`survey`: the survey's "Email me when the course opens" tick; `home`: the old homepage form), `created` |
| `survey_responses` | `answers` (the whole answer object), `variant`, `email` (optional), `created` |

Spam: a hidden `website` field (honeypot), a rate limit of 5 sign-ups / survey answers per minute
per visitor (Settings → Rate limits), and a waitlist that answers `{ ok: true }` to every accepted
sign-up, new or repeat, so it never reveals who's on the list.

## Before going live

- a domain and a host (PocketBase is one binary: any small VPS, behind a reverse proxy with HTTPS)
- Settings → Application: the site URL; Settings → Mail: SMTP, if emails are to be sent
- behind a proxy, set the trusted proxy headers so rate limits see real visitor IPs
- back up `pb_data/` (the dashboard has scheduled backups)

## The trailer

The player shows `assets/video/course-trailer.jpg` and our play button; the
click swaps in the browser's own player with `assets/video/course-trailer.mp4` (`trailer()` in
`survey/js/survey.js`). That file is a 1080p copy of the 4K render. The trailer is also on YouTube
(<https://youtu.be/XrOtaiz0EoQ>) for the channel and for sharing; the site doesn't embed it, because
YouTube's player adds its own captions, a "More videos" button and the video's title.

After a new trailer render (`--scale=2` for 4K):

```bash
ffmpeg -i ../out/promo/course-trailer-4k.mp4 -vf "scale=1920:1080:flags=lanczos" \
  -c:v libx264 -preset slow -tune animation -crf 18 -pix_fmt yuv420p \
  -c:a aac -b:a 160k -movflags +faststart pb_public/assets/video/course-trailer.mp4
```
