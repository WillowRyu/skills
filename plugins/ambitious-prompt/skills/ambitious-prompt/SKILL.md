---
name: ambitious-prompt
description: Raise the ambition of a task or prompt before running it, along three axes — Altitude (ask for the outcome, not the task), Depth (do it the way a field-leading expert would, from raw material, with an outside judge), and Range (bring in methods from other fields). Diagnoses which axis fits, rewrites the request as a ladder of copy-paste-ready prompts from modest to bold, names the data, tools, and external check each one needs, and then runs the rung the user picks. Use this whenever the user asks to make a prompt or task more ambitious, better, deeper, bolder, or higher quality, asks "how should I ask for this", "what am I not asking for", "improve this prompt", "rewrite my prompt", or says things like "프롬프트 개선해줘", "프롬프트 퀄리티 올려줘", "더 야심차게", "더 깊게 해줘", "이 작업 어떻게 시키면 좋을까" — and also when a request looks like a small slice of an obviously larger goal and the user asks for the best possible result.
---

# Ambitious Prompt

People usually hand a model their best guess at the *steps* toward what they want. The guess is sized to what they believe is possible, which is often smaller than what the model can actually do. This skill re-sizes the request before any work starts.

The framework comes from Felix Rieseberg's essay ["How to be more ambitious: A tutorial for humans with models"](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/). It names four kinds of ambition. **Speed** (same work, less time) needs no technique, so this skill covers the other three: **Altitude**, **Depth**, and **Range**.

Reply in the user's language. Write the rewritten prompts in the language the user wrote their original in, unless they ask otherwise.

## The workflow

1. **Find the real outcome.** Read the task and whatever context is available (repo, files, data, connected tools). Work out what the user wants to be true afterwards, and who the result is for. If that cannot be inferred, ask one question about it. Do not ask more than one; a wrong guess stated openly is cheaper for the user than an interview.
2. **Pick the axis.** Use the tells below. Most tasks have one axis that pays off far more than the others. Recommend that one and say why in a sentence. Combine axes only when the user wants the maximum version.
3. **Build the ladder.** Write three rungs for the chosen axis, each a complete prompt that could be pasted into a fresh session. Rung 1 is a small step up from the original; rung 3 is the boldest version that is still honest about what exists.
4. **Name the requirements.** For each rung, list what it needs that the original did not: raw data, tool or system access, the ability to install or run things, and the outside check that will show the result is right.
5. **Let the user choose, then run it.** Present the ladder and ask which rung to run. If the user already said to just proceed, run the recommended rung and say which one it is. Higher rungs cost more time and tokens and may touch more systems, so the choice of scope belongs to the user.

If the task is a quick lookup, a one-line fix, or something where a bigger version would only add delay, say so and do the task as asked. Ambition is a tool for work that has an outcome behind it, and applying it everywhere makes it noise.

## Choosing the axis

| Axis | Use it when | Avoid it when |
| --- | --- | --- |
| Altitude | The task serves a goal beyond itself; it recurs; people will hold meetings about the result; the user keeps feeding task after task toward the same end | The work is creative or the task is the whole point |
| Depth | One piece of work has to be done really well; a claim needs to be true, a system fast, an analysis trustworthy | There is no raw material or no way to check the result |
| Range | The result has to persuade, teach, or be experienced by someone; the obvious single-field approach gives a generic answer | The task is narrow and mechanical |

## Altitude: ask for the outcome

A task is a guess at how to reach a goal. Climb by asking "and what should happen after that?" until the goal itself is on the table, then hand the model that.

The typical ladder:

1. **From output to understanding.** Replace "produce X" with the question X exists to answer. Give all the source material available instead of the pre-digested summary. *"Update the numbers in the review deck"* becomes *"Tell me what changed this quarter, why, and what we should do about it."*
2. **From understanding to decisions.** Ask for the few decisions that matter most, with directions and arguments for and against each.
3. **From this instance to the mechanism.** State why the recurring activity exists, and ask for a better way to serve that purpose: designed, shown against the user's own history to have caught things earlier, and run beside the current process before replacing it. *"Fix this crash"* becomes *"Keep the app crash-free."*

Rung 3 usually needs the workflow to change, so say what the agent must be able to reach on its own for the loop to hold without a human relaying each step: where the signals come from (logs, crash reports, metrics), how to map them to code and versions, and where it can reproduce and verify. List these as prerequisites. A standing goal with no access is only a wish.

## Depth: do it the way the best in the field would

Depth is a deeper version of the same task, never a bigger one. Before rewriting, answer four questions about the task:

1. What would a top professional in this field do here that the user is not asking for?
2. What is the rawest material they would start from, in place of what has already been summarized?
3. Which specific methods and tools would they use?
4. What, other than the model or the user, would show the result is right?

Then rewrite the prompt to ask for exactly that. The techniques that make up the rungs:

- **Instruments, not vocabulary.** Asked to "act like an expert", a model tends to change its tone and keep its methods. Name the methods: a database and a statistical model where a markdown table was the default, a profiler where a guess was, a real test harness where reading the code was. The user does not need to know the instruments; work them out and write them into the prompt.
- **A stretch target, stated as reachable.** If 10s needs to become 5s, ask for 200ms. A hard specific goal produces more than "do your best", and it forces a different approach where a modest goal invites tuning. When the work is run, keep pushing past the first plateau, and report the measured result as it is. A stretch target that was not reached is still reported as not reached.
- **Challenge what is believed.** Take a belief the task rests on and ask for it to be reproduced from raw data, adversarially. *"We believe churn is an onboarding problem. Try to reproduce that from the raw data."*
- **Produce new knowledge.** Once inside the raw material, ask for what nobody knows yet, with proof that it holds on data it was not built from. *"Find the earliest signal of churn we don't know about, and show it predicts on data it has not seen."*
- **An outside judge.** A model grading its own work mostly confirms it. Every depth prompt names an external check, ideally a tool that can be run repeatedly for immediate feedback: a test suite, a benchmark, held-out data, a compiler, a linter, a measurement, a reviewer with fresh context. If no outside check exists, say so in the ladder and propose building one as the first step.

## Range: bring in other fields

Work used to be scoped to one discipline because involving five was too expensive. That limit is mostly gone. Range asks which other fields would change the result.

- **Replace the nouns with verbs.** The noun hides the job. A quarterly review is not "a deck"; it is getting busy people to believe a story about cause and effect and to decide under uncertainty in thirty minutes. Rewrite the task this way first; the verbs show which fields have something to offer.
- **Assemble the crew.** Suppose the result had to be the best ever made. Who would be brought together? Name the fields, and for each one the concrete thing it contributes. Include an adversarial side whose job is to break the result (for a financial narrative, what a short seller or a forensic accountant would check).
- **Methods, not costumes.** Use the crew to find techniques and steps. Asking the model to *sound* like a short seller makes the transcript stranger and the result no better; asking it to do the research a short seller does before taking a position changes the result. Every crew member in the rewritten prompt appears as a procedure with an output.

Where the host supports subagents or parallel threads, give each field its own worker with a narrow brief and merge the findings; otherwise run the fields as sequential passes over the same material.

## What to show the user

Use this structure:

```
**Outcome:** <one sentence: what the user wants to be true afterwards>
**Recommended axis:** <Altitude | Depth | Range> — <one sentence why>

### Rung 1 — <short label>
<complete rewritten prompt>
Needs: <data / tools / access>  ·  Judge: <external check>

### Rung 2 — <short label>
...

### Rung 3 — <short label>
...

**Recommendation:** <which rung to run now and what is missing for the next one>
```

Each rung's prompt has to stand on its own: someone pasting it into a new session with no history should get the intended work. That means it states the goal and what it is for, names the source material and where it lives, names the methods, and says what done looks like and how it will be checked. A higher rung repeats what it shares with the one below it; "everything in Rung 2, plus…" leaves the user assembling the prompt by hand.

## Running a rung

When the user picks a rung, do the work in this session if the requirements are met. Before starting, check the "Needs" list against what is really reachable; if raw data or a tool is missing, say which, and either ask for it or drop to the highest rung that can be done honestly. Results come with what the outside judge said, including failures and the gap to any stretch target.

A bolder prompt widens what the work is *about*. It does not widen what may be changed without asking: actions that are hard to undo, that reach outside the workspace, or that spend money still need the user's go-ahead, at any rung.
