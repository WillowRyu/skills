# Willow Skills

**English** | [한국어](README.ko.md)

A collection of WillowRyu's skills and workflows for **Claude Code, Codex, Antigravity (App / IDE / CLI), Gemini CLI**, and other [Agent Skills](https://agentskills.io)-compatible tools. Each plugin is independently installable; see the host-specific instructions below.

## Install

### Claude Code

```
/plugin marketplace add WillowRyu/skills
/plugin install <plugin>@willow
/reload-plugins
```

- `<plugin>` is one of the plugin names below (e.g. `study-coding-mode`).
- **Update later:** `/plugin marketplace update willow`, then `/plugin install <plugin>@willow` again.

### Codex

Requires Node.js 18+ on `PATH` and a Codex version with plugins and `UserPromptSubmit` hooks. The package was checked with Codex CLI 0.147.0.

```bash
codex plugin marketplace add WillowRyu/skills
codex plugin add study-coding-mode@willow
```

Review and trust the plugin's hooks when Codex prompts, then start a new task. Hook trust is required for automatic study-mode reminders. See [Codex hooks](https://learn.chatgpt.com/docs/hooks#plugin-bundled-hooks).

- **Update later:** `codex plugin marketplace upgrade willow`, then `codex plugin add study-coding-mode@willow` and start a new task. Review updated hooks if prompted.
- **Develop from a local checkout:** use `codex plugin marketplace add /absolute/path/to/skills` instead of the GitHub source, then install with the same command. For later local edits, ask Codex's `$plugin-creator` to update this plugin from the local marketplace; its update flow refreshes the version cachebuster and reinstalls the package. Start a new task afterward.
- The Codex marketplace currently contains `study-coding-mode`, `command-code-delegate`, and `ambitious-prompt`. Install `agent-handoff` through its existing universal skill installer below; its upstream repository does not yet provide a Codex plugin manifest.

### Antigravity (App / IDE / CLI)

Currently `ambitious-prompt` ships a native Antigravity manifest (`.antigravity-plugin/plugin.json`).

With the **Antigravity CLI (`agy`)**, install directly from GitHub or a local checkout (plugins installed into `~/.gemini/config/plugins/` sync automatically with the Antigravity App and Antigravity IDE):

```bash
agy plugin install https://github.com/WillowRyu/skills/tree/main/plugins/ambitious-prompt
```

From a local checkout (or inside an interactive `agy` session via `/plugin install /absolute/path/to/skills/plugins/ambitious-prompt`):

```bash
agy plugin install ./plugins/ambitious-prompt
```

Without `agy` (Antigravity App or Antigravity IDE only), either install the skill via the universal Agent Skills CLI below, or copy `plugins/ambitious-prompt` into `~/.gemini/config/plugins/ambitious-prompt` (global) or `<project>/.agents/plugins/ambitious-prompt` (workspace).

### Gemini CLI

Install an individual skill directly from GitHub (defaults to user scope `~/.gemini/skills/`; add `--scope workspace` for the current project only):

```bash
gemini skills install https://github.com/WillowRyu/skills.git --path plugins/ambitious-prompt/skills/ambitious-prompt
```

`ambitious-prompt` also ships `gemini-extension.json`, so from a local checkout you can install or link it as a Gemini CLI extension:

```bash
gemini extensions install ./plugins/ambitious-prompt
# or symlink for live local development:
gemini extensions link ./plugins/ambitious-prompt
```

Inside an interactive session, run `/skills list` to confirm discovery and `/skills reload` after local edits.

### Other coding agents & models

- **Any Agent Skills-compatible coding agent** (Cursor, Windsurf, GitHub Copilot, OpenCode, Cline, Roo Code, plus Antigravity and Gemini CLI):
  ```bash
  npx skills@latest add WillowRyu/skills --skill ambitious-prompt -g
  # or install to all detected/configured agents at once:
  npx skills@latest add WillowRyu/skills --skill ambitious-prompt -g -a '*'
  ```
  You can also copy `plugins/<name>/skills/<name>/` manually into `~/.agents/skills/<name>/` (global) or `<project>/.agents/skills/<name>/` (workspace).
- **Web chats, APIs, and any other LLM** (ChatGPT, Claude.ai, Gemini web, DeepSeek, local models, etc.):
  Pure-instruction skills such as [`ambitious-prompt`](plugins/ambitious-prompt/skills/ambitious-prompt/SKILL.md) require no scripts, hooks, or host-specific APIs. Copy the Markdown body below the `---` YAML frontmatter into your system prompt, Custom Instructions, ChatGPT Custom GPT / Project, Claude Project, or Gemini Gem — or paste it directly into a conversation ahead of your draft task or prompt. When no local repo or tool access is available, it still produces the three-rung ladder with `Needs` and `Judge` so you can paste the chosen rung into any agent or run it yourself.

## Plugins

### `agent-handoff`

Claude Code plugin:

```
/plugin install agent-handoff@willow
```

Codex — install all four skills together:

```bash
npx skills@latest add WillowRyu/agent-handoff --skill '*' -g -a codex
```

The universal installation includes the skills and their resources. The Claude plugin's automatic file-write approval hook is not installed; Codex uses its own permissions. See the [upstream installation and permissions guide](https://github.com/WillowRyu/agent-handoff#install).

A strict **3-stage handoff workflow for coding agents** — `plan` → `execute` → `verify` — with disk-backed state (`.handoff/*.md`) so each stage can run in a **fresh chat / context**. That means verification and code review happen with clean context instead of the same agent grading its own work. Supports multi-phase plans and parallel subagent execution.

- **Skills:** `setup-handoff`, `plan`, `execute`, `verify`
- **Source & full docs:** [github.com/WillowRyu/agent-handoff](https://github.com/WillowRyu/agent-handoff) — it lives in its own repository and is included here by reference.

### `study-coding-mode`

Claude Code:

```
/plugin install study-coding-mode@willow
```

Codex: `codex plugin add study-coding-mode@willow` after adding the marketplace above.

A **learn-by-typing tutor mode.** Instead of writing the optimal code *for* you, the AI becomes a tutor: it explains the *why*, hands you one small step at a time to **type yourself**, verifies your code, and proactively teaches the architecture, patterns, and terminology as you go. Use it when you want to actually understand and be able to judge what you're building — not just receive finished code.

**The loop:**

1. Breaks the work into the smallest *learnable* steps and shares a roadmap (and why that order).
2. For each step: explains the **why** first → hands you the exact small piece to **type** → **verifies the code you typed** → at key decisions, offers **2–4 named deep-dive topics** to explore.
3. Ask anything, anytime — terminal tables/code by default, or a **styled HTML explainer** for big or visual topics.

**Code boundary:** you type the meaningful code; the AI fills only pure boilerplate/config on request, and never silently takes over.

**Turn it on / off in Claude Code:**

```
/study-coding-mode:toggle            # flip on / off
/study-coding-mode:toggle junior     # turn on at a level: junior | mid | senior
/study-coding-mode:toggle status     # check
```

**In Codex**, type `$` and select `study-coding-mode:study-coding-mode`. The examples below abbreviate the selected skill as `$study-coding-mode`; standalone installs use that unprefixed name.

```text
$study-coding-mode                  # flip on / off
$study-coding-mode on               # enable, preserving the current level
$study-coding-mode junior           # enable/change level: junior | mid | senior
$study-coding-mode status           # report state only
$study-coding-mode off              # exit
```

…or say *"study coding mode"* / *"teach me as we build, I'll type it"*. Natural-language activation preserves an existing level. Pick a **teaching level** — `junior` (default; unpacks terms with plain definitions and analogies), `mid`, or `senior` — at the start or anytime by asking (*"explain this more simply"*, *"switch to senior"*). Ordinary explanation requests do not activate the mode.

The full plugin's `UserPromptSubmit` hook re-asserts the active mode on subsequent prompts, including after context compaction, until you turn it off. Both hosts intentionally share the legacy `.claude/study-coding-mode` marker in the session working directory: switching hosts in that directory preserves the mode and level. Keep this local state out of commits. Installing the complete skill directory (including `scripts/`) on its own provides the controls but does **not** install the reminder hook; use `$study-coding-mode on` to resume at the saved level after context loss. A bare invocation would toggle an active mode off. Copying only `SKILL.md` is insufficient for the controls.

### `command-code-delegate`

Claude Code:

```
/plugin install command-code-delegate@willow
```

Codex: after adding the marketplace above, run `codex plugin add command-code-delegate@willow`, then type `$` and select the namespaced skill `command-code-delegate:command-code-delegate` (standalone installs use the unprefixed name).

Delegates **code implementation, test authoring/execution, and build/lint/type checks by default** — full features and complex work — to a **configured Command Code CLI worker** (`cmd -p`), while the **main model owns requirements, planning, design decisions, work breakdown, and truly final independent verification**. The main model scopes complex work into worker tasks and may read code and run targeted decisive checks for final acceptance, but does not routinely duplicate the worker's full suite. The worker implements, reviews its own diff, runs the relevant checks, fixes defects, re-runs them, and only then hands back a final result; follow-up fixes and retests outside the micro-edit exception below go back to the worker.

- **Role split:** the main model fixes the purpose, requirements, design, allowed change scope, acceptance criteria, and test/verification strategy, and splits complex work into scoped worker tasks; the worker implements and self-verifies; the main model then independently reviews the final diff. When the worker hits material design ambiguity it escalates with evidence and options instead of deciding for itself, and the main model decides so the worker can continue. Do not let the worker self-approve and stop there; send follow-up fixes and retests outside the micro-edit exception back to the worker. Your explicit instructions can always override this split.
- **Micro-edit exception:** the main model may handle a change directly only when it is a clear micro-edit — a single-file local change (or semantics-identical mechanical repetition) with the edit location and expected diff already fixed so no exploration, diagnosis, or design judgment is needed; no new behavior, business logic, or test design; not an API, schema, DB, migration, auth, security, permission, payment, medical-data, infra, concurrency, async, state, cache, dependency, or generated-code change; and no conflict risk with parallel or user edits. Line count is only a secondary indicator, not a qualification or automatic allowance, and any uncertainty, scope growth, or second logical change means delegate. See the [skill](plugins/command-code-delegate/skills/command-code-delegate/SKILL.md) for the full criteria.
- **Execution settings:** the worker runs non-interactively as `cmd -p --output-format json` with an appropriate `--max-turns`. The model, reasoning effort, and permission mode follow your request first, then applicable personal/project instructions, then your existing Command Code config. When you don't specify a model or effort, the skill omits `--model`/`--effort` so the CLI resolves its own defaults — it never invents a value or silently changes persistent config. It does not force a permission mode; the CLI's settings apply, and `--yolo` is added only when you have already explicitly authorized it.
- **Your preferences:** anything you leave unspecified falls back to your Command Code config and its CLI defaults, so a personal default — say, a particular model or effort you keep in your own instructions — is honored for that run without being baked into the skill.
- **Making delegation your default:** a single delegation does not change how the agent behaves on later tasks. Persistent default delegation requires you to instruct it separately (for example, *"Delegate all implementation and testing to Command Code by default and reserve yourself for planning and review"*).
- **Run logs and sessions:** each worker run streams its NDJSON event output and stderr to a per-run log so the full stream never floods the main context. Afterward the main model reads the final `result` record (`subtype`, `sessionId`, `stopReason`, `usage`, `durationMs`, `finalText`) and exit code, then records the CLI-returned `sessionId` and log path — it never assumes an ID before the CLI returns one. Follow-up fixes for the same feature resume that session explicitly (`cmd -p --resume <sessionId>`) while its context is still valid; a substantially changed design or stale context starts a new session with a concise current handoff. A missing `usage` field is reported as unknown, and no token savings are claimed without a comparison.
- **Worker handoff:** the worker's final report gives its status, changed files, the actual verification commands with exit codes and result summaries, evidence log paths, and unresolved items. Costs, timing, and rework are reported only when measured.

**Running the worker on another PC:** the machine that executes the delegations needs its own prerequisites, none of which this skill installs — the Command Code CLI **`cmd`** installed and on `PATH`, **Node.js 22 or newer** (if a directory selects Node 20, prefix that call's `PATH` with the Node 22+ bin directory), and an authenticated Command Code account with access to the chosen model (sign in with `cmd login`). Installing this skill/plugin does **not** install the CLI, perform authentication, or copy any personal global `AGENTS.md` instructions; those live on that machine and must be set up there separately. Install the CLI through its official distribution and confirm `cmd --version` before delegating.

### `ambitious-prompt`

- **Claude Code:**
  ```
  /plugin install ambitious-prompt@willow
  ```
- **Codex:** after adding the marketplace above, run `codex plugin add ambitious-prompt@willow`, then type `$` and select `ambitious-prompt:ambitious-prompt`.
- **Antigravity (App / IDE / CLI):**
  ```bash
  agy plugin install https://github.com/WillowRyu/skills/tree/main/plugins/ambitious-prompt
  ```
  Or copy `plugins/ambitious-prompt` into `~/.gemini/config/plugins/ambitious-prompt` (global) or `.agents/plugins/ambitious-prompt` (workspace), or install as a skill via `npx skills`.
- **Gemini CLI:**
  ```bash
  gemini skills install https://github.com/WillowRyu/skills.git --path plugins/ambitious-prompt/skills/ambitious-prompt
  ```
  Or from a local checkout: `gemini extensions install ./plugins/ambitious-prompt` (or `gemini extensions link ./plugins/ambitious-prompt`).
- **Other coding agents (Cursor, Windsurf, Copilot, OpenCode, etc.):**
  ```bash
  npx skills@latest add WillowRyu/skills --skill ambitious-prompt -g
  ```
- **Any other LLM (ChatGPT, Claude.ai, Gemini web, DeepSeek, local LLMs, API):** paste the body of [`plugins/ambitious-prompt/skills/ambitious-prompt/SKILL.md`](plugins/ambitious-prompt/skills/ambitious-prompt/SKILL.md) (below the `---` frontmatter) into your system prompt, Project/Gem instructions, or directly into a chat before your draft prompt.

**Raises the ambition of a task or prompt before any work starts.** People hand a model their best guess at the steps, sized to what they believe is possible. This skill finds the outcome behind the request and rewrites it along the axis that pays off most, based on Felix Rieseberg's [How to be more ambitious](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/):

- **Altitude** — ask for the outcome, not the task (*"fix this crash"* → *"keep the app crash-free"*).
- **Depth** — do it the way a field-leading expert would: raw material, real instruments, a stretch target, and an outside judge.
- **Range** — bring in methods from other fields, as procedures and never as role-play.

The output is a **three-rung ladder** of copy-paste-ready prompts from modest to bold, each with the data, tools, and external check it needs. You pick a rung and the skill runs it. For trivial tasks it says so and does the task as asked.

**How to use it:**

1. Give it the task or the prompt you were about to send, in your own words: *"I was going to tell the agent 'optimize the search endpoint'. Make that prompt better."* Phrases like *"make this more ambitious"*, *"improve this prompt"*, or *"I want a deeper version of this, not a bigger one"* trigger it across Claude Code, Codex, Antigravity, Gemini CLI, and other Agent Skills hosts. You can also invoke it explicitly with `/ambitious-prompt <task>` in Claude Code and Antigravity (App / CLI), or select it with `$` in Codex. In web chats or APIs without a skill loader, paste the `SKILL.md` body before your draft prompt.
2. It replies with the outcome it inferred, the axis it recommends, and three rungs. Each rung is a full prompt with a `Needs` line (data, tools, access) and a `Judge` line (the external check).
3. Pick a rung. Say *"run rung 2"* to have it done in the same session, or paste the prompt into a fresh session or another agent. Fill in the `<...>` placeholders first; the more of the context you give up front (stack, where the data lives, who reads the result), the fewer placeholders you get.

**Which axis fits:**

| Axis | Good fit | Poor fit |
| --- | --- | --- |
| Altitude | Recurring work; work people hold meetings about; a task that is one step toward a larger goal | Creative work; a task that is the whole point |
| Depth | One thing that has to be done really well and can be measured or checked | No raw material, or no way to verify the result |
| Range | Results that have to persuade, teach, or be experienced | Narrow, mechanical tasks |

**Good to know:**

- Higher rungs cost more time and tokens and usually need more access (raw data, the ability to run code, tracing, staging). The skill lists these and leaves the choice of rung to you.
- A bolder prompt widens what the work covers. It does not widen what the agent may change without asking; hard-to-undo or outward-facing actions still need your go-ahead.
- Stretch targets are reported as measured. A target that was not reached is reported as not reached.
- The test cases under `plugins/ambitious-prompt/skills/ambitious-prompt/evals/` cover one Altitude, one Depth, one Range, and one trivial task. With Claude Code v2.1.269 or later, run them from the skill directory with `claude plugin eval . --allow-tools Write,Edit,Bash` (these are billed model runs).

## Adding a new skill

Each skill ships as its own installable plugin under `plugins/`.

1. Copy the template:
   ```
   cp -R templates/skill-plugin plugins/<name>
   mv plugins/<name>/skills/skill-name plugins/<name>/skills/<name>
   ```
2. Edit `plugins/<name>/skills/<name>/SKILL.md` — set `name:` and `description:` (include trigger phrasing) and write the body.
3. Edit the manifests copied from the template:
   - `.claude-plugin/plugin.json`: set `name`, `description`, `homepage`, and `skills` (`["./skills/<name>"]`).
   - `.codex-plugin/plugin.json`: use the same name and version, set the metadata and `interface` presentation fields, and keep `skills` as `"./skills/"`.
   - `.antigravity-plugin/plugin.json`: use the same `name` and `version`, set `displayName`, `description`, `suggestedPrompts`, and `homepage` (Antigravity auto-discovers `skills/`).
   - `gemini-extension.json`: use the same `name`, `version`, and `description` (Gemini CLI auto-discovers `skills/`).
4. Register it in `.claude-plugin/marketplace.json` under `plugins`:
   ```json
   { "name": "<name>", "description": "<one-line>", "category": "<category>", "source": "./plugins/<name>" }
   ```
5. Register it in `.agents/plugins/marketplace.json` under `plugins`:
   ```json
   {
     "name": "<name>",
     "source": { "source": "local", "path": "./plugins/<name>" },
     "policy": { "installation": "AVAILABLE", "authentication": "ON_INSTALL" },
     "category": "Developer Tools"
   }
   ```
   Paths resolve from the repository root. This catalog is for Codex; the Claude catalog remains separate.
6. Check installation in each host, then commit and push. Users install with `/plugin install <name>@willow` in Claude Code or `codex plugin add <name>@willow` in Codex.

A plugin can bundle Claude **commands** (`commands/`) and shared **hooks** (`hooks/hooks.json`). Provide Codex controls through the skill itself. Both hosts discover `hooks/hooks.json`; Codex also supplies `CLAUDE_PLUGIN_ROOT` for compatibility. See `study-coding-mode` for an example and the [Codex packaging reference](https://developers.openai.com/plugins/build/plugins).

## Development checks

```bash
node --test tests/*.test.js
```

This checks manifest consistency and schema constraints (including Antigravity and Gemini CLI manifests and `SKILL.md` frontmatter bounds) alongside real marker changes and reminder input/output for `study-coding-mode` using temporary projects. If you have `agy` installed, you can also run `agy plugin validate ./plugins/<name>` on plugins with `.antigravity-plugin/plugin.json`. After installing `study-coding-mode`, smoke-test `on`, `senior`, `status`, a normal follow-up prompt, context compaction followed by another prompt, and `off` in a disposable project. Confirm that `status` does not enable the mode and that the selected level survives reloading the skill.

## License

MIT © 2026 WillowRyu
