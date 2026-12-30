---
name: bulk-reader
description: "Delegate bulk file reading to GPT Luna 6 subagent. Use when you need to read files >350 lines, answer questions across 3+ files, or summarize large diffs."
---

Dispatch the subagent with the question that needs to be answered (use --question "<question>" syntax) and the file paths (--paths <file1> [<file2> ...] syntax).

Each call is independent. To ask a follow-up, ask again with the same `--paths` — the files
go to the CPT Luna 6 subagent, never into your context, so re-sending them costs you nothing.

Verify specific line numbers or exact values before using them in edits.
