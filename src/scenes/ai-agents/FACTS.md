# ai-agents: facts

Setup's theory video about AI agents, split out of `install-pi` on 25 Nov 2026 (its explainer
part, plus a new "which agent" scene). No ESP-IDF API is shown in this video.

**Read:** Pi `@earendil-works/pi-coding-agent` **1.6.0** (README, `docs/quickstart.md`,
`docs/models.md`, its model catalog `pi-ai/dist/providers/data/*.json`), pi.dev (25 Nov 2026),
Anthropic's models overview and model-choice blog post (9 Nov 2026), Claude Code docs
(code.claude.com/docs/en/overview, how-claude-code-works), OpenAI Codex CLI
(github.com/openai/codex README, learn.chatgpt.com/docs/codex/cli and its CLI reference).

The facts for the model part (large language model, companies, subscription vs API key,
Anthropic's four models and their prices, the author's opinions) are the ones in
`src/scenes/install-pi/FACTS.md` ("Pi", "Anthropic's models", "The course author's opinions");
they moved here with the scenes. Changes since:

| Line | What changed | Source |
|---|---|---|
| `o1` | "OpenAI's GPT models" instead of "OpenAI's Codex": in this video Codex is OpenAI's *agent*; its models are called GPT (`gpt-5.5`, `gpt-6.1-sol`, …) | Pi catalog `openai.json`, `openai-codex.json`; Codex CLI start screen "model: gpt-6.1-sol" |
| `l3` | "fixing one mistake in your code" instead of "fixing one bug" (*bug* was never defined; Whisper heard "buck") | Anthropic blog: Sonnet for "a bug fix or a feature built against a spec" |
| `o1b`, `o3` | cut ("Pi can sign in to both", "the steps in Pi are the same"): Pi comes in at the end now | |

## Which agent (new scene)

| Fact | Source |
|---|---|
| Claude Code is Anthropic's agent: "an agentic coding tool that reads your codebase, edits files, runs commands … Available in your terminal, IDE, desktop app, and browser" | code.claude.com/docs/en/overview |
| Claude Code runs Anthropic's Claude models (signed in with a Claude subscription or a Console account) | code.claude.com/docs/en/quickstart |
| Codex CLI "is a coding agent from OpenAI that runs locally on your computer"; its models are OpenAI's GPT models (`--model gpt-6.2-sol`); `--oss` can use a local open model instead | github.com/openai/codex README; learn.chatgpt.com/docs/cli/reference |
| → "each of those agents is built around its own company's models" (true of both: made by the company, defaulting to and signing in for its models) | the two rows above |
| Pi is not made by a model company (Earendil Inc., pi.dev footer) and works with "15+ providers, hundreds of models: Anthropic, OpenAI, Google, Azure, Bedrock, Mistral, Groq, Cerebras, xAI, Hugging Face, Kimi For Coding, MiniMax, NVIDIA, OpenRouter, Ollama, and more" | pi.dev; Pi README |
| "Switch models mid-session with /model or Ctrl+L" → "switch to a different model, or even a different company, and keep the agent" | pi.dev |
| Pi is "a minimal agent harness"; "ships with powerful defaults but skips features like sub-agents and plan mode … install a package that does it your way" → "light and simple", "extensions for almost anything that other agents can do" | pi.dev "Why Pi?" and "What we didn't build" |
| The model cards in the Pi view (Claude, GPT, Grok, Gemini, DeepSeek, Qwen, Mistral, Kimi) are all in Pi's catalog | `pi-ai/dist/providers/data/`: anthropic, openai, xai, google, deepseek, qwen-token-plan, mistral, kimi-coding / moonshotai |
| Extension tiles (search the web, sub-agents, MCP tools, voice, email, Claude subscription; plan mode, themes, permission gates, SSH, prompt templates, sandbox) | pi.dev "Primitives, not features"; pi.dev/packages |

## The course author's opinions (said as his)

- He uses Pi; which agent the learner uses is up to them.
- (and the model opinions in `install-pi/FACTS.md`: Opus 5.5 with a subscription; GPT and Grok
  good options; DeepSeek and Qwen need watching closely)
