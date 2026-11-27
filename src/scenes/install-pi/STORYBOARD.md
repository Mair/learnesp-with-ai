# install-pi: storyboard (v2)

**Narration** follows `SCRIPT.md` "Sound like a teacher, not a list"; the exact lines are in
`timeline.ts` `VO`. Slug `install-pi`, composition `InstallPi`, output
`out/0-setup/4-install-pi.mp4`. Setup's fourth video, after `ai-agents` (the theory, split out of
this video on 25 Nov 2026); next: chips and boards.

**v2 (the author's review, 25 Nov 2026):**
- "Pi" is voiced as "Pie" everywhere (`voiced()`); the voice read it as the letter P.
- The theory (what an agent is, models, Anthropic's line-up, other options) moved to `ai-agents`,
  which ends on "which agent": the model companies' own (Claude Code, Codex) vs Pi.
- A short tour of pi.dev before installing: the headline, the menu, Why Pi, providers,
  extensions, then the install box with its curl / PowerShell tabs.
- Before the extension: how to get to the package catalog (Packages in pi.dev's menu), how many
  packages there are, the filter, the result, the package page with its install command.
- Dictation: you can say your prompts instead of typing them; the best tool depends on your
  operating system; mine is VoxType with the Parakeet speech model on Linux; lots of options; ask
  Pi "What free dictation software will work best on my machine?".
- Pi changes the code: print the chip's unique serial number, type and capabilities; build,
  flash, monitor on the board; then a short walk through the new code's highlights.

**Shape:** three takes joined into one (`npm run install-pi:join`) + two overlays (`Overlay.tsx`).
- **Take C** (`RUN_ONLY=1 … install-pi-code.ts`, `npm run install-pi:take-run`): build → flash →
  Maximize Panel → monitor → `main.c`, on the code take B's Pi wrote (no Pi, no sign-in). Take B's
  own build/flash/monitor stopped (the small panel hid the first output lines), so the join uses B
  up to `restore-click` and C from there.
- **Take A** (`capture/takes/install-pi.ts`): pi.dev tour → VS Code terminal → installer → new
  terminal → pi.dev/packages → `pi install …` → Pi → `/login` → claude.ai Authorize (a person
  clicks it through VNC; the CAPTCHA stretch is cut) → `/model` → "What does this project do?".
  Leaves Pi signed in in `capture/.devhome-pi` for take B.
- **Take B** (`capture/takes/install-pi-code.ts`, `BOARD=…`): `pi -c` (the same session) → the
  code prompt → Pi edits `main.c` → Restore Panel → build (wrench) → flash (lightning) → monitor
  → `main.c` in the editor. Removes the sign-in from both homes when done.

| # | Beats | Take events | VO (gist) | Visual |
|---|---|---|---|---|
| 1 | intro | hold `begin` | last video: what an agent is, why Pi; now install it and put it to work; the steps | overlay: "Installing Pi", six step cards |
| 2 | vsc | hold | back in VS Code, hello_world from the first project video | |
| 3 | site … curl | `web1-start` → `curl-shown` | pi.dev; headline (harness = an agent like Pi); the menu (docs, models, packages); Why Pi (kept small, you adapt it); 15+ providers (provider defined); extensions / packages; back at the top: the install command; curl tab = Linux, Mac; PowerShell tab = Windows; I use curl | spots on the headline, menu, Packages; zoom on each section; tabs |
| 4 | term … term2 | `back-vsc` → `term2` | Ctrl+backtick (terminal defined), Maximize Panel, the curl command (Windows: PowerShell card), Node.js → y, install → y, PATH → y, start → n, exit, new terminal | as v1 |
| 5 | web2 … pkgPage | `web2-start` → `pkg-cmd` | API key out of the box, a subscription needs an extension: where extensions come from; Packages in the menu; >5,000 packages (a package is how an extension is shared); filter "anthropic auth"; pi-anthropic-auth by gotgenes; its page and install command | spots: link, count, filter, result, command |
| 6 | ext … tour | `back-vsc2` → `login-typing` | pi install + name; trust / open source; start Pi; extension, box, folder, warning | as v1 |
| 7 | login … modelSet | → `prompt-typing` | /login, account, providers, anthropic, browser, Authorize, logged in, extra-usage warning, /model, opus-5-5 | as v1 |
| 8 | prompt, answer | → `answer` | What does this project do? → Pi reads main.c, answers | as v1 |
| 9 | dict | hold `answer` | dictation: say it, software types it; depends on your OS; Linux: VoxType + Parakeet (speech model, runs on your computer); lots of options; ask Pi which free one | overlay: mic → dictation → Pi box; three OS cards; the question typed in a Pi box |
| 10 | code … summary | `code-begin` → `restore-click` | let the chip tell us about itself; what we'll ask for, then the prompt read word for word as it is typed (like dictation); Pi reads, works out the ESP-IDF functions, edits; its summary | typed prompt, Pi working (sped up), summary |
| 11 | build, flash, mon, output | `restored` → `monitor-exit` | wrench, lightning, monitor (as in the first project video); the new lines; serial number = MAC address, set at the factory, different on every chip | status-bar spots, toasts, the output |
| 12 | editor, walk, walk2 | → `code-end` | open main.c; the highlights, each line said once (from the code Pi wrote) | spots on the lines |
| 13 | outro | hold | installed, signed in, changing your code; next: ESP32 chips and boards | |
