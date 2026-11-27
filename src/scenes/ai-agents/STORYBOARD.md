# ai-agents: storyboard

Slug `ai-agents`, composition `AIAgents`, output `out/0-setup/3-ai-agents.mp4`. Setup's third
video: the theory half of "working with an AI agent", split out of `install-pi` (25 Nov 2026,
the author's review: "one video that explains the theory, the other the installation of Pi").
Next: installing Pi (`install-pi`, Setup 4).

**Goal:** a beginner knows what an AI agent does, that a large language model does the thinking,
what an account costs (subscription vs API key), Anthropic's four models and why the author uses
Opus 5.5, the other model options, and that there are many agents: the model companies' own
(Claude Code, Codex) and Pi, which works with models from almost every company. Pi is the
author's pick; the choice is the learner's.

Narration: the exact lines are in `timeline.ts` `VO`. "Pi" is voiced as "Pie" everywhere
(`voiced()`); the voice read it as the letter P.

| # | Scene | VO (gist) | Visual |
|---|---|---|---|
| 1 | intro | last video: Hello world; before installing an agent, what one is; reminder: writes code from plain words, reads files, writes code, runs commands | monitor "Hello world!" → your words → agent → 3 outputs |
| 2 | model | the agent doesn't think: a large language model on a company's computers; request → answer, edits files, runs commands; lots of companies, each names its models; account: subscription or API key; mine: Claude, subscription, Opus 5.5 | agent ⇄ cloud, company grid, two cards, "Opus 5.5" |
| 3 | lineup | four models; bigger = more capable, slower, costs more; Haiku / Sonnet (one mistake in your code) / Opus (Anthropic: start here) / Fable | four cards with bars |
| 4 | why | Sonnet half, small job plenty; whole project → Opus; Fable twice; ESP32 code: Opus plenty | price bars ½ · 1 · 2 |
| 5 | others | GPT (OpenAI), Grok (xAI) good options; DeepSeek, Qwen watch closely | four cards with verdicts |
| 6 | agents | which agent? lots; some made by the model companies: Claude Code (Anthropic), Codex (OpenAI), each built around its own models; Pi isn't made by a model company, works with almost all; switch model or company, keep the agent; light, simple; extensions; the one I use, up to you | two rows agent → own models; Pi fanning out to 8 model cards, the lit line hopping Claude → GPT → Grok; Pi + extension chips; three agents, Pi "the one I use", "up to you" |
| 7 | go | next up: installing Pi | "Installing Pi" card |
