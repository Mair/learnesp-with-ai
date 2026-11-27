# install-pi: facts

> **v2 (25 Nov 2026):** the theory part (agents, models, Anthropic's line-up, other options) moved
> to `ai-agents` (its `FACTS.md` points back here for those facts, which stay below). New in v2:
> the pi.dev tour, the package catalog, dictation, Pi changing the code (sections at the end).
> ESP-IDF in the take's sandbox is **v6.1.0** (status bar; `idf.currentSetup` =
> `~/.espressif/v6.1/esp-idf`), the newest installed there.

**Read:** Pi `@earendil-works/pi-coding-agent` **1.6.0** (the v2 take installed **1.6.1**: `pi-up` shows v1.6.1) (installed by the take; its `README.md`,
`docs/quickstart.md`, `docs/models.md`, `docs/providers.md`, `docs/packages.md`), the installer
`https://pi.dev/install.sh` (24 Nov 2026), `@gotgenes/pi-anthropic-auth` **3.6.0** (`README.md`),
Anthropic's models overview and model-choice blog post (9 Nov 2026), VS Code with the ESP-IDF
extension 2.3.0 and ESP-IDF v6.1.0 (status bar). No ESP-IDF API is shown in this video.

**The take is a source:** `take.json` events, recorded 24 Nov 2026 on Linux in the take's sandbox
(home shown as `/home/learner`, Node.js hidden from PATH as on a machine without it).

## Pi

| Fact | Source |
|---|---|
| "Pi is a minimal, extensible agent harness"; "ships with powerful defaults but skips features like sub-agents and plan mode … install a package that does it your way" | Pi README |
| Extensions, skills, prompt templates and themes, bundled as Pi packages, installed from npm or git with `pi install npm:…` | Pi README, `docs/packages.md`, pi.dev |
| "Packages can execute extension code … Review third-party package source before installing it." | `docs/packages.md` |
| "15+ providers, hundreds of models": Anthropic, OpenAI, Google, Azure, Bedrock, Mistral, Groq, Cerebras, xAI, Hugging Face, Kimi, MiniMax, NVIDIA, OpenRouter, Ollama … | pi.dev |
| A **model** generates Pi's responses; a **provider** is the service or account Pi uses to reach it; a subscription, an API key, or a local model | `docs/quickstart.md` §3 |
| Install: macOS/Linux `curl -fsSL https://pi.dev/install.sh \| sh`; Windows `powershell -c "irm https://pi.dev/install.ps1 \| iex"` | Pi README, quickstart |
| Pi needs Node.js 22.19 or newer; the installers can install it if needed | Pi README |
| Commands inside Pi start with `/` (`/login`, `/model`, `/quit`) | `docs/slash-commands.md`; take (`pi-up`: "/ commands") |
| `/login` → choose a provider → OAuth (subscription) or API key; `/model` picks among models with working sign-in | `docs/models.md` |
| Subscription sign-in offered for: Anthropic (Claude Pro/Max), OpenAI (ChatGPT Plus/Pro, "OpenAI Codex"), xAI (Grok/X subscription), GitHub Copilot, Kimi, Meta, OpenRouter | `pi-ai/dist/auth/oauth/*.js` provider names; take `providers` (list shows OpenAI Codex) |

## The installer (take events)

| Event | On screen |
|---|---|
| `logo` | the Pi logo, "Pi Installer · There are many agent harnesses but this one is yours" |
| `node-ask` | "Pi needs Node.js 22.19.0 or newer and npm. Install them now with standalone Node.js? [Y/n]" (only when Node.js is missing: `install.sh` `run_preflight_checks`) |
| `node-done` | "✓ Node.js and npm install complete" |
| `action` | "Pi will install to /home/learner/.pi/agent/bin/pi" · "Choose an action: y Install Pi (default) · n Do nothing" (a single key, no Enter) |
| `installed` | "Pi was installed successfully." |
| `path-ask` | "Pi was installed, but your shell is not using that install yet. Add /home/learner/.pi/agent/bin to your PATH in /home/learner/.bashrc now? [Y/n]" |
| `start-ask` | "Start pi now? [Y/n]" (the installer can't change the PATH of the terminal it runs in: `install.sh` comment above `prompt_start_pi`) |
| `term2` | a new terminal reads `.bashrc`, so `pi` is found |
| `ext-done` | "Installed npm:@gotgenes/pi-anthropic-auth" |
| `pi-up` | Pi v1.6.0: "[Extensions] @gotgenes/pi-anthropic-auth" · "Warning: No models available. Use /login …" · footer `~/esp32/hello_world` |
| `auth-method` | "Select authentication method: → Sign in with an account · Sign in with an API key" |
| `providers` | "Select provider to configure:" Radius, OpenRouter, Anthropic, GitHub Copilot, Kimi For Coding, Meta, OpenAI, OpenAI Codex … (1/9) |
| `browser-method` | "Select Anthropic login method: → Browser login (default) · Copy code login (headless)" |
| `auth-page` | claude.ai: "Claude Code would like to connect to your Claude chat account", "Contribute to your Claude subscription usage", **Authorize** / Decline. (Pi uses the same sign-in as Claude Code: the OAuth client id in `pi-ai/dist/auth/oauth/anthropic.js` is Claude Code's.) "Logged in as …" (blurred) |
| `auth-ok` | "Authentication successful · Signed in to Anthropic. You may now close this page." |
| `logged-in` | "Logged in to Anthropic. Selected claude-opus-5-5." · "Warning: Anthropic subscription auth is active. Third-party harness usage draws from extra usage and is billed per token, not your Claude plan limits. Manage extra usage at https://claude.ai/settings/usage." · footer `claude-opus-5-5` |
| `models` | `/model`: claude-opus-5-5 [anthropic] · default, claude-fable-5, -5-1, -5-2, claude-haiku-4-5, -5-5, claude-opus-4-5 … |
| `answer` | "What does this project do? Answer in one sentence." → Pi runs `ls`, `cat main/*.c` → "This is an ESP-IDF project for the ESP32-S3 that prints "Hello world!" to the serial console once at startup." |

A CAPTCHA appeared when the take's script clicked Authorize; a person clicked it through VNC (the
take waits for the click). The wait is cut from the video.

## The Anthropic auth extension

| Fact | Source |
|---|---|
| "improves compatibility with Anthropic Claude Pro/Max OAuth (i.e., your Claude subscription)"; "Pi works great with Anthropic API keys out of the box" | extension README |
| Install `pi install npm:@gotgenes/pi-anthropic-auth`; then `/login anthropic` as usual | extension README |
| Pi's extra-usage warning "still appears on every Anthropic OAuth session and is not suppressed by this extension" | extension README |
| Open source, MIT, github.com/gotgenes/pi-anthropic-auth | extension `package.json` |

## Anthropic's models (9 Nov 2026)

Source: platform.claude.com/docs/en/models/overview; claude.dev/blog/which-claude-model-should-you-build-with
(Addy Osmani, 9 Nov 2026). Pi's catalog (`pi-ai/dist/providers/data/anthropic.json`) has the same prices.

| Model | Anthropic's description | Price per million tokens in / out | Latency |
|---|---|---|---|
| Haiku 5.5 | high-volume, latency-sensitive tasks (classification, extraction, routing) | from $0.10 / $0.50 | fastest |
| Sonnet 5.5 | "the best combination of speed and intelligence"; well-scoped everyday work, "like a bug fix or a feature built against a spec" | $2 / $10 | fast |
| Opus 5.5 | "long-running agentic coding and knowledge work"; "If you're unsure which model to use, start with Claude Opus 5.5"; default model in Claude Code | $4 / $20 | moderate |
| Fable 5.2 | "demanding reasoning and long-horizon agentic work"; "the hardest technical projects"; "Anthropic's most capable generally available model for technical fields" | $8 / $40 | moderate |

- On screen and in the VO only as ratios: **Sonnet = half of Opus**, **Fable = twice Opus** (blog:
  Opus "costs half as much per input and output token as Fable 5.2"; Sonnet "at half the Opus 5.5
  token price").
- Blog: "Just because you have a clear spec doesn't mean you should use Sonnet … can still be
  difficult enough to warrant Opus 5.5."
- Not shown: Mythos 5.2 (verified organisations only), effort levels, per-token prices.

## The course author's opinions (said as his)

- He uses Pi because it is lightweight, simple and easy to use, and its extensions let it do most of
  what other agents do.
- He uses Anthropic's Opus 5.5 with a subscription; for ESP32 code he finds Opus plenty.
- OpenAI's Codex and xAI's Grok are good options too.
- DeepSeek and Qwen can work in a lot of situations, but need watching very closely.

## pi.dev (take A, 25 Nov 2026)

| Fact | Source |
|---|---|
| Headline "There are many agent harnesses but this one is yours"; "Pi is a minimal agent harness. Adapt Pi to your workflows, not the other way around." | pi.dev hero (`site-hero`) |
| Menu: Documentation, Changelog, Models, Packages, Radius | pi.dev sticky menu (`site-menu`) |
| "Why Pi?": "Pi is a minimal agent harness … Customize Pi with extensions, skills, prompt templates, and themes. Bundle them as Pi packages and share via npm or git." → "kept small on purpose, so you adapt Pi to the way you work" | `site-why` |
| "15+ providers, hundreds of models: Anthropic, OpenAI, Google, … Authenticate via API keys or OAuth." A *provider* is "the service or account Pi uses to reach" a model | `site-providers`; Pi `docs/quickstart.md` §3 |
| "Primitives, not features: Features that other agents bake in, you can build yourself. Extensions are TypeScript modules … Don't want to build it? Ask Pi to build it for you. Or install a package that does it your way." | `site-prims` |
| Install tabs: curl (`curl -fsSL https://pi.dev/install.sh \| sh`), PowerShell, npm, pnpm, bun | `install-box`, `ps-shown`, `curl-shown` |
| "Harness is just another name for an agent like Pi": Pi calls itself an agent harness (README: "a minimal, extensible agent harness"); the harness is the program around the model that gives it tools | Pi README; pi.dev |

## The package catalog (take A)

| Fact | Source |
|---|---|
| pi.dev → Packages (menu) → pi.dev/packages, "All packages" | `pkg-link`, `pkgs`, `pkgs-all` |
| "1-50 / 5484" packages on the day of the take → "more than five thousand" (re-read `pkgs-count` on a new take) | `pkgs-count` |
| A package bundles extensions, skills, prompt templates and themes; installed with `pi install npm:…` → "a package is how an extension is shared" | pi.dev; `docs/packages.md` |
| Filter "anthropic auth" → @gotgenes/pi-anthropic-auth and others (e.g. @cortexkit/pi-anthropic-auth) | `results`, `result-name`, `result-other` |
| The package page shows `$ pi install npm:@gotgenes/pi-anthropic-auth` | `pkg-cmd` |

## Dictation

| Fact | Source |
|---|---|
| The course author dictates with **VoxType** on Linux: "Push-to-Talk Voice-to-Text for Linux and macOS"; hold a hotkey, speak, release, the text is typed at the cursor | voxtype.io; github.com/peteonrails/voxtype README; his `~/.config/voxtype/config.toml` (voxtype 0.7.1, `engine = "parakeet"`, push-to-talk) |
| with the **Parakeet** speech model (`parakeet-tdt-0.6b-v3`): NVIDIA's speech recognition model; VoxType runs it on your own computer ("Local by default … No cloud") | his config `[parakeet] model`; voxtype.io/docs/PARAKEET; huggingface.co/nvidia/parakeet-tdt-0.6b-v3 |
| "lots of different options for every operating system" and "ask Pi" are the author's words; no other tool is named | review of 25 Nov 2026 |

## Pi changes the code (takes B and C, 26 Nov 2026)

**Takes:** B = `take-b.json` (Pi's run, used up to `restore-click`); C = `take-c.json` (build, flash,
monitor, editor; no Pi; on the `main.c` B's Pi wrote). The board: an ESP32-S3 (QFN56) rev v0.1,
8 MB embedded PSRAM, 16 MB flash, on its UART port (CH343, `/dev/ttyACM0`); `esptool chip-id`:
MAC f4:12:fa:e2:29:38. ESP-IDF v6.1.0 in the take's sandbox.

| Fact | Source |
|---|---|
| The prompt: "Update main.c so it also prints the chip's unique serial number, the type of chip it is, and its capabilities. Don't build it, I'll build and flash it myself." | `take-b.json` `prompt` |
| Pi read the ESP-IDF headers (`esp_chip_info.h` doc comment on screen), then wrote `main/main.c` and `main/CMakeLists.txt` | `code-done` frame |
| Pi's summary: serial number = "the chip's base MAC address, which the factory burns in permanently and which is unique to each chip … ESP32 chips have no separate serial number field"; chip type = model name, silicon revision, number of CPU cores; capabilities = 2.4 GHz WiFi, Bluetooth Classic, Bluetooth LE, 802.15.4, built-in flash or PSRAM; flash size | `code-done` frame, `take-b.json` `code-done.text` |
| "I also changed main/CMakeLists.txt to add REQUIRES esp_hw_support spi_flash, which declares the two components the new code uses" → VO "so that the build knows which parts of ESP-IDF the new code uses" | `code-done` frame |
| `main.c` (60 lines): `chip_model_name()` (a switch from `esp_chip_model_t` to a name); `esp_efuse_mac_get_default(mac)` + printf `%02X:…`; `esp_chip_info(&info)` + printf of model, `revision / 100`.`revision % 100`, cores; printf of `info.features & CHIP_FEATURE_*` (WIFI_BGN, BT, BLE, IEEE802154, EMB_FLASH, EMB_PSRAM); `esp_flash_get_size(NULL, &flash_size)` | `take.json` `mainc` |
| The MAC is the base MAC address programmed into eFuse at the factory (`esp_efuse_mac_get_default`: "Return base MAC address which is factory-programmed by Espressif in EFUSE"), different on every chip | ESP-IDF v6.1 `components/esp_hw_support/include/esp_mac.h:102` |
| Build Successful (incremental, ~18 s), Flash Done (UART) | `build-done`, `flash-done` |
| Monitor output: `Hello world!` · `Serial (base MAC): F4:12:FA:E2:29:38` · `Chip: ESP32-S3, revision v0.1, 2 CPU core(s)` · `Features: WiFi(2.4GHz) BLE` · `Flash: 2 MB (external)` · `I (274) main_task: Returned from app_main()` | `mon-out` text |
| "W (228) spi_flash: Detected size(16384k) larger than the size in the binary image header(2048k). Using the size in the binary image header." → the project is set up for 2 MB (sdkconfig default); this board has 16 MB; `esp_flash_get_size` returns the 2 MB in use | `mon-out` text |
| A core = the part of the chip that runs code; the S3 has two (Xtensa LX7 dual core) | `esptool chip-id` "Dual Core"; datasheet |
| BLE = Bluetooth Low Energy (the S3 has Bluetooth 5 LE, no Bluetooth Classic, which is why "BT-Classic" isn't printed) | `esptool chip-id` "BT 5 (LE)" |

The lab run (25 Nov, `pi -p`, same prompt) wrote similar code and built cleanly with ESP-IDF v6.0.2.
