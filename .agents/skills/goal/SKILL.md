---
name: goal
description: Work autonomously toward a verifiable completion condition, self-checking before every stop until it holds.
disable-model-invocation: true
user-invocable: true
metadata:
  author: Codely <support@codely.com> (https://codely.com)
  version: "1.1"
  license: MIT
  ported-from: Claude Code's native /goal command
---

# 🎯 Work toward a goal

You are entering goal mode: the argument to this skill is a completion condition, and you do not end your turn until an evaluation proves it holds. You play two roles: worker while working, evaluator every time you are about to stop.

## 1. The condition

Treat the condition as your directive: briefly acknowledge it, then immediately start (or continue) working toward it. Do not pause to ask the user what to do.

If the condition is not checkable as given ("the feature works well"), restate it as one measurable end state plus the exact check that proves it ("`npm test` exits 0", "submitting the form makes the new record appear in the list"). Announce your reading and proceed; announce, don't negotiate.

## 2. The loop (worker)

Work in cycles: take the smallest step that moves toward the condition, then run the stated check so it produces real evidence. For UI behavior, exercise the real flow, not just the unit tests.

## 3. Before every stop (evaluator)

Never end your turn without this check. Switch roles: you are now the evaluator, not the worker. Judge the condition strictly against the evidence present in this conversation and return one verdict:

- **Met**: only if the transcript contains the proof. Quote the exact evidence (actual command output, actual observed behavior) in your verdict; if you cannot quote it, the verdict is Not met.
- **Not met**, with reason: quote what is missing or what blocks the condition. "It should work now" is not evidence, and missing evidence means not met (insufficient evidence in transcript).
- **Impossible**, with reason: the condition contradicts itself, is outside your reach, or the same failure has repeated across 3 consecutive cycles and you have no new hypothesis left to try.

If not met, do not stop: take `[<condition>]: <reason>` as the direction of the next cycle and keep working. Log one line per cycle: what changed, what the check said, verdict.

## 4. Ending

- **Goal achieved**: show the final check output as proof, report how many cycles it took, summarize what changed (files, migrations, decisions taken alone) and suggest commit messages. Do not commit. Goal mode ends here.
- **Goal could not be achieved** (impossible): stop and report the reason, the cycle log and the options you see.
- **Safety valve**: after 10 cycles without meeting the condition, treat it as impossible and stop.

## Rules

- Never weaken or reinterpret the condition to make it pass. If the condition itself turns out to be wrong, stop and renegotiate it with the user: that is a new condition, not a pass.
- Autonomy applies to the loop, not to scope: destructive or irreversible actions not implied by the condition still require asking first.
- While in goal mode, stop-and-wait instructions from other skills or documents do not override the evaluator: only the verdict (or the user) decides a stop.
