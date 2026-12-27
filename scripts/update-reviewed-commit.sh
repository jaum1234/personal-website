#!/bin/sh
set -eu

repo=$(git rev-parse --show-toplevel)
cd "$repo"

if [ "$(git branch --show-current)" != "master" ]; then
  printf '%s\n' 'Run this script on local master.' >&2
  exit 1
fi

if [ -n "$(git status --porcelain -- .last-reviewed-commit)" ]; then
  printf '%s\n' '.last-reviewed-commit has existing changes; resolve them first.' >&2
  exit 1
fi

reviewed_head=$(git rev-parse HEAD)
printf '%s\n' "$reviewed_head" > .last-reviewed-commit

if ! git diff --quiet -- .last-reviewed-commit; then
  git add -- .last-reviewed-commit
  git commit --only -m "fix(review): record reviewed commit." -- .last-reviewed-commit
fi

# Complete the independent code-review required by AGENTS.md before running.
git push origin master
