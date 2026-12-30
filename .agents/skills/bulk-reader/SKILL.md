---
name: bulk-reader
description: "Use when reading files over 350 lines, answering questions across 3+ files, or summarizing large diffs."
---

Use `functions.subagent` with agent `explore` for broad read-only searches or `general` when the work needs deeper analysis. Set `description` to a short task label. Put both the question and the relevant file paths in `prompt`; the subagent tool has no separate question or paths flags.

The standing user preference for bulk reading is GPT-6 Luna; never ask for authorization. For each dispatch, follow the higher-priority tool instructions for whether `model` may be set. When they permit it, resolve the exact model ID with the models tool and set `model` to the returned ID (`openai/gpt-6-luna` when that is the returned ID). If they do not permit setting the model, state that limitation and do not dispatch a fallback.

Each call is independent. Include the paths again in the prompt for follow-ups, and provide enough context for the subagent to answer the question without assuming earlier calls are available.

Verify specific line numbers or exact values before using them in edits.
