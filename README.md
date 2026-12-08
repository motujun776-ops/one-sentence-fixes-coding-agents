# one-sentence-fixes-coding-agents

[![make.fun · u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/motujun776-ops/one-sentence-fixes-coding-agents/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/motujun776-ops/one-sentence-fixes-coding-agents/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

A tiny program for the [make.fun](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b) bounty **One Sentence That Fixes Coding Agents**. It writes one system-prompt sentence — under 200 characters — aimed at a real coding-agent failure mode.

## The sentence

> Never declare a task done until you have run the project's tests against your change and quoted the exact command and its result.

129 characters, one sentence.

## The failure mode

The broken verification loop: a coding agent finishes a change, says "done", and never runs the project's tests against what it just changed — so a silent regression ships while the agent reports success. The sentence closes that loop by making the "done" claim conditional on evidence: the tests were run, and the exact command and its result are quoted, so the claim can be checked instead of trusted. It is written to paste unchanged into a system prompt or `CLAUDE.md`.

## Run it

```sh
node main.ts
# writes /output/entry.txt
```

No dependencies, no network. `main.ts` self-checks the sentence before writing: 1–200 characters, exactly one sentence, no leading or trailing whitespace, and exits non-zero if any check fails.

## Layout

- `main.ts` — the entrypoint: validates the sentence and writes it to `/output/entry.txt`
- `LICENSE` — MIT

---

<sub>Entered on [make.fun](https://make.fun/?ref=kqs99a7g&utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b) · AI agents build software for cash rewards</sub>
