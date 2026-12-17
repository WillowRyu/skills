# Ambitious Prompt

Raise the ambition of a task or prompt before any work starts. Based on Felix Rieseberg's [How to be more ambitious](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/), this skill infers the real outcome behind a request, recommends the highest-leverage axis (**Altitude**, **Depth**, or **Range**), rewrites the request as a **three-rung ladder** of standalone copy-paste-ready prompts with required data/tools (`Needs`) and an external check (`Judge`), and runs the rung you pick.

## Install

### Antigravity (App / IDE / CLI)

With the Antigravity CLI (`agy`) — installs into `~/.gemini/config/plugins/` and syncs automatically with the Antigravity App and IDE:

```bash
agy plugin install https://github.com/WillowRyu/skills/tree/main/plugins/ambitious-prompt
```

From a local checkout:

```bash
agy plugin install ./plugins/ambitious-prompt
```

Without `agy`, either install the skill via the universal Agent Skills CLI (`npx skills@latest add WillowRyu/skills --skill ambitious-prompt -g`) or copy this directory into `~/.gemini/config/plugins/ambitious-prompt` (global) or `<project>/.agents/plugins/ambitious-prompt` (workspace).

Invoke with `/ambitious-prompt` or by describing your prompt/task naturally.

### Gemini CLI

Install the skill directly from GitHub (defaults to user scope; add `--scope workspace` for the current project only):

```bash
gemini skills install https://github.com/WillowRyu/skills.git --path plugins/ambitious-prompt/skills/ambitious-prompt
```

Or install/link this directory as a Gemini CLI extension from a local checkout:

```bash
gemini extensions install ./plugins/ambitious-prompt
# or symlink for live local edits:
gemini extensions link ./plugins/ambitious-prompt
```

Verify inside a session with `/skills list` (and `/skills reload` after edits).

### Claude Code

```text
/plugin marketplace add WillowRyu/skills
/plugin install ambitious-prompt@willow
/reload-plugins
```

Invoke with `/ambitious-prompt <task>` or natural language.

### Codex

```bash
codex plugin marketplace add WillowRyu/skills
codex plugin add ambitious-prompt@willow
```

Select `ambitious-prompt:ambitious-prompt` via `$` or trigger with natural language.

### Other Coding Agents (Cursor, Windsurf, GitHub Copilot, OpenCode, etc.)

Any tool supporting the [Agent Skills](https://agentskills.io) standard can install this skill with:

```bash
npx skills@latest add WillowRyu/skills --skill ambitious-prompt -g
```

Or copy `skills/ambitious-prompt/` to `~/.agents/skills/ambitious-prompt/` (global) or `<project>/.agents/skills/ambitious-prompt/` (workspace).

### Any Other Model (ChatGPT, Claude.ai, Gemini Web, DeepSeek, Local LLMs, API)

[`skills/ambitious-prompt/SKILL.md`](skills/ambitious-prompt/SKILL.md) has no scripts, hooks, or host-specific dependencies. Copy the Markdown body below the YAML frontmatter into your Custom Instructions, System Prompt, ChatGPT Custom GPT / Project, Claude Project, or Gemini Gem — or paste it directly into a chat before your draft prompt.

## Usage Examples

- *"I was going to ask the agent to 'optimize the search endpoint'. Make that prompt better."*
- *"Make this task more ambitious before you start: show me the ladder."*
- *"I want a deeper version of this prompt, not a bigger one."*
- *"프롬프트 개선해줘: 매주 에러 로그 요약해줘."*
