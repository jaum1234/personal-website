---
name: committing
description: Use when the user asks to commit changes, amend a commit, or draft/review a commit or pull-request description, especially when unrelated working-tree changes or a possibly pushed commit create scope or history risks.
---

# Committing

## Overview

When the user asks to commit, create the commit; do not stop after drafting its message. A CL is either a pull request or a single commit. Keep its explanation durable and its scope limited to changes in the current context window.

## Required References

**REQUIRED:** Read [Conventional Commits](references/conventional-commits.md) before writing a commit message.

**REQUIRED:** Read [Commit title and body](references/commit-description.md) before writing a commit or pull-request description.

## Commit Only Authorized Changes

The current context window is the files discussed, inspected, or changed in this task, including changes made by subagents. Stage each allowed file by name: `git add -- path/to/file`. Never use `git add .`, `git add -A`, or `git add --all`.

Before committing, inspect `git diff --cached --name-only`. Unrelated files stay unstaged unless the user explicitly asks to include them. A parent agent may commit its subagents changes when those changes are in the current context.

## Keep CLs Reviewable

Usually separate refactorings from feature changes or bug fixes when they can stand alone—for example, move or rename a class separately from fixing its bug. This makes each CL easier for reviewers to understand. Related test code must always be committed in the same commit as its production code.

## Amend Safely

Before `git commit --amend`, refresh and check every configured remote: `git fetch --all --prune`, then `git branch -r --contains HEAD`. If the target commit is reachable from any remote branch, do not amend it; create a new commit. If the remote check cannot complete, do not amend—ask the user or create a new commit when that is appropriate.

## Pull-Request Shape

```text
<Imperative, specific, complete-sentence summary of what the CL changes.>

<Problem or motivation.>
<Why this approach; relevant implementation detail.>
<Known limitation, follow-up, measurement, bug/design reference, or durable context, if applicable.>
```

For a commit, use the two required references. For a pull request, read the first line alone, then the body without the diff: both must explain the change, rationale, and any important limitation.
