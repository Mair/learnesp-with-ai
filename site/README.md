# Learn ESP32 with AI: the website

One program, [PocketBase](https://pocketbase.io), serves the pages and stores the data.

| Path | What |
|---|---|
| `pb_public/index.html` | the homepage (`css/home.css`, `js/home.js`, on top of the house style `css/house.css`) |
| `pb_public/survey/` | the course survey (prototype A is `survey/index.html`; B, C and the gallery `prototypes.html` are kept) |
| `pb_public/assets/` | trailer copies (`video/`), stills, clips and drawings from the videos |
| `pb_migrations/` | the database tables, in code: `subscribers` (the waitlist) and `survey_responses` |
| `pb_hooks/forms.pb.js` | honeypot, email clean-up, quiet duplicates for the public forms |
| `tools/shoot.mjs` | Playwright screenshots of the survey pages |
| `SURVEY.md` | notes on the survey prototypes |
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
| `subscribers` | `email` (unique, lower-cased), `source` (`home`, …), `created` |
| `survey_responses` | `answers` (the whole answer object), `variant`, `email` (optional), `created` |

Spam: a hidden `website` field (honeypot), a rate limit of 5 sign-ups / survey answers per minute
per visitor (Settings → Rate limits), and a waitlist that answers `{ ok: true }` to every accepted
sign-up, new or repeat, so it never reveals who's on the list.

## Before going live

- a domain and a host (PocketBase is one binary: any small VPS, behind a reverse proxy with HTTPS)
- Settings → Application: the site URL; Settings → Mail: SMTP, if emails are to be sent
- behind a proxy, set the trusted proxy headers so rate limits see real visitor IPs
- back up `pb_data/` (the dashboard has scheduled backups)

## After a new trailer render

```bash
ffmpeg -i ../out/promo/course-trailer.mp4 -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p \
  -c:a aac -b:a 128k -movflags +faststart pb_public/assets/video/course-trailer.mp4
```
(same for `course-trailer-short`).
