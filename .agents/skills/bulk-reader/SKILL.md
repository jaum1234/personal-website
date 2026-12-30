---
name: bulk-reader
description: "Use when reading files over 350 lines, answering questions across 3+ files, or summarizing large diffs."
---

Use `functions.subagent` with agent `explore` for broad read-only searches or `general` when the work needs deeper analysis. Set `description` to a short task label. Put both the question and the relevant file paths in `prompt`; the subagent tool has no separate question or paths flags.

The standing user preference for bulk reading is GPT-6 Luna. Treat this preference as an explicit model request: don't ask for authorization. Resolve the exact model ID with the models tool before dispatch and set `model` to the returned ID (`openai/gpt-6-luna` when that is the returned ID). If the harness does not permit setting `model`, state that limitation rather than silently switching models.

Each call is independent. Include the paths again in the prompt for follow-ups, and provide enough context for the subagent to answer the question without assuming earlier calls are available.

Verify specific line numbers or exact values before using them in edits.
