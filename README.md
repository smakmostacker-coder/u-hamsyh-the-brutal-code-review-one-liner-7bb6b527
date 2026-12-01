# The Brutal Code Review One-Liner

[![make.fun](https://make.fun/badge/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527.svg)](https://make.fun/bounty/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-brutal-code-review-one-liner-7bb6b527)
[![rank](https://make.fun/badge/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527/smakmostacker-coder/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527/rank.svg)](https://make.fun/bounty/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-brutal-code-review-one-liner-7bb6b527)
[![reward](https://make.fun/badge/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527/smakmostacker-coder/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527/reward.svg)](https://make.fun/bounty/u-hamsyh-the-brutal-code-review-one-liner-7bb6b527/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-brutal-code-review-one-liner-7bb6b527)

One scathing line of code review feedback, the kind a reviewer leaves on a pull request — aimed at the code, never at the person:

> You named it `isValid` and it returns true for every input, including the ones it was written to reject.

## Run it

Requires Node 22 or later. No dependencies, no network, no secrets.

```sh
node main.ts
```

This writes the single line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), after validating the gate: 1–240 characters, one line, not only whitespace, no double spaces or tabs, ends with a period.
