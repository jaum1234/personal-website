---
name: bulk-reader
description: "Use when reading files over 350 lines, answering questions across 3+ files, or summarizing large diffs."
---

Use `functions.subagent` with agent `explore` for broad read-only searches or `general` when the work needs deeper analysis. Set `description` to a short task label. Put both the question and the relevant file paths in `prompt`; the subagent tool has no separate question or paths flags. Use GPT-6 Luna for bulk reading only after the user explicitly requests or authorizes that model. If they have not, ask whether they authorize GPT-6 Luna before dispatching and wait for their answer. When authorized, set `model` to the verified ID `openai/gpt-6-luna`. For any other explicitly requested model, look up its exact provider/model ID with the models tool and use the returned ID; never guess it.

Each call is independent. Include the paths again in the prompt for follow-ups, and provide enough context for the subagent to answer the question without assuming earlier calls are available.

Verify specific line numbers or exact values before using them in edits.
