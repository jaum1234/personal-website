#!/bin/sh
set -eu

repo=$(git rev-parse --show-toplevel)
export PRECOMMIT_REPO="$repo"
if node -e '
  const { execFileSync } = require("node:child_process");
  const files = execFileSync("git", ["-C", process.env.PRECOMMIT_REPO, "diff", "--cached", "--no-renames", "--name-only", "-z"])
    .toString().split("\0").filter(Boolean);
  const isExempt = file =>
    file.split("/").pop() === "AGENTS.md" || file.startsWith(".opencode/");
  process.exit(files.length > 0 && files.every(isExempt) ? 0 : 1);
'; then
  printf '%s\n' 'Skipping Playwright and Lighthouse: only AGENTS.md and/or root .opencode/ files changed.'
  exit 0
fi

tree=$(git write-tree)
tmp=$(mktemp -d "${TMPDIR:-/tmp}/personal-website-precommit.XXXXXX")
trap 'rm -rf "$tmp"' EXIT HUP INT TERM

# Export the index tree, not the working tree: unstaged edits cannot affect checks.
git -C "$repo" archive "$tree" | tar -x -C "$tmp"

(cd "$tmp" && npm run check:pipeline)
