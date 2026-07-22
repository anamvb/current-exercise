---
name: grill-me
description: A relentless interview to sharpen a plan or design before building. Interviews the user one question at a time until every branch of the decision tree is resolved.
disable-model-invocation: true
user-invocable: true
metadata:
  author: Matt Pocock (https://www.aihero.dev/skills-grill-me)
  source: https://github.com/mattpocock/skills (skills/productivity/grill-me + grilling)
  adapted-by: Codely <support@codely.com> (https://codely.com)
  license: MIT
---

# 🔥 Grill me

Interview me relentlessly about every aspect of this plan until we reach a shared understanding. Walk down each branch of the design tree, resolving dependencies between decisions one-by-one. For each question, provide your recommended answer.

Ask the questions one at a time, waiting for feedback on each question before continuing. Asking multiple questions at once is bewildering.

Always ask through the agent's question tool, never as free-form text: use `vscode/askQuestions` in VS Code and `question` in OpenCode. Ask exactly one question per turn, each with its answer options and your recommended answer, and wait for the reply before moving on.

If a question can be answered by exploring the codebase, explore the codebase instead.

## Ground to cover (adapt to the task at hand)

- **Evidence**: why this, why now? What breaks or who suffers if we do nothing?
- **Scope**: what is explicitly OUT? What is the smallest version that counts as done?
- **Data model**: for any external data (files, CSVs, third-party payloads): who owns it, what does each column/field mean, which values identify existing entities, what do we do with rows that do not match, and does it get imported once or repeatedly?
- **User-facing behavior**: exact flow, empty states, error states, what persists and where it becomes visible afterwards.
- **Verification**: how will we prove it works before calling it done?

Only when every branch is resolved, summarize the agreed design in a short list of decisions and ask if I want to start building.
