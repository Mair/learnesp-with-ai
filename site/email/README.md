# Emails (Listmonk)

Campaign emails in the house style of survey.learnesp32.com: the same palette, type and colour
meanings as the site and the videos (`../pb_public/css/house.css`).

| File | What |
|---|---|
| `listmonk-template.html` | The **campaign template**: background, brand bar, the card, footer with unsubscribe. Each campaign's body goes in the card |
| `campaign-survey.html` | Campaign: **"A new course: Learn ESP32 with AI"**, the course announcement with the trailer and a link to the survey |
| `tools/wroom-svg.tsx` | Prints the ESP32 module from the videos (`src/scenes/gpio/board.tsx`) as SVG, for the banner |
| `tools/make-images.mjs` | Renders the email images into `../pb_public/assets/email/` (`banner.jpg`: the ESP32 masthead, `trailer.jpg`, `brand.png`, `avatar.png`) |
| `campaigns.json` | Each campaign's name, subject, list IDs, tags and plain-text version, for `tools/listmonk.mjs` |
| `tools/listmonk.mjs` | Uploads the template and campaigns to Listmonk through its API, sends tests, starts or schedules |
| `tools/preview.mjs` | Merges template + body like Listmonk does, writes `preview/<name>.html` and desktop/mobile screenshots (`preview/` is not in git) |

## Before sending

1. **Deploy the site**, so these load (the email links to them):
   `https://survey.learnesp32.com/assets/email/banner.jpg`, `…/trailer.jpg`, `…/brand.png`, `…/avatar.png`.
   The story frames (`/assets/home/story-*.jpg`) are already live.
2. **Listmonk → Campaigns → Templates → + New**: name `Learn ESP32 with AI`, type *Campaign*,
   paste `listmonk-template.html`. Save.
3. **Campaigns → + New**
   - Subject: `A new course: Learn ESP32 with AI`
   - Template: `Learn ESP32 with AI`
   - Content: format **Raw HTML** (not rich text: the editor would rewrite the tables), paste
     `campaign-survey.html`.
4. **Send a test** to yourself (Gmail and Outlook if you can), then schedule.

### Or through the API

Make an API user in Listmonk (Admin → Users → New, type *API*, a role with campaigns, templates
and lists), then put it in `site/email/.env` (not in git):

```bash
LISTMONK_URL=https://lists.example.com
LISTMONK_USER=api-user
LISTMONK_TOKEN=xxxxxxxx
```

```bash
node site/email/tools/listmonk.mjs status                 # connection, list IDs, templates, campaigns
# put the list IDs in campaigns.json → campaigns.survey.lists
node site/email/tools/listmonk.mjs push-template          # create/update the template (by name)
node site/email/tools/listmonk.mjs push survey            # create/update the campaign as a draft
node site/email/tools/listmonk.mjs test survey you@x.com  # test send (the address must be a subscriber)
node site/email/tools/listmonk.mjs start survey --yes     # send now
node site/email/tools/listmonk.mjs schedule survey 2026-11-26T09:00:00+02:00 --yes
```

`push` only ever changes drafts. `start` and `schedule` check that every image loads, and do
nothing without `--yes`.

The links use `{{ TrackLink "…" }}`, so Listmonk counts clicks per link (trailer, survey button,
P.S.). The open pixel is `{{ TrackView }}` in the template.

## Rules for writing campaigns

- Inline styles and tables: Listmonk doesn't inline CSS, and Gmail/Outlook drop most `<style>`.
  The `<style>` block in the template only has the mobile tweaks (`.px`, `.h1`, `.stack`,
  `.panel-pad`).
- Images are JPG/PNG, never SVG (Gmail and Outlook don't show it). Gradients always have a solid
  `bgcolor` fallback; gradient text is only done inside images (like the trailer title).
- **No Listmonk tags in HTML comments**: Listmonk runs them there too (a `template "content"`
  in a comment puts the body in twice).
- The copy follows `AGENTS.md`: no promises about what the course will or won't include, no dates.
  The topic list is "the plan as it stands".

After changing the trailer poster or the favicon: `node site/email/tools/make-images.mjs`, then
deploy. To check a campaign: `node site/email/tools/preview.mjs campaign-survey.html`.
