#!/bin/sh
set -eu

repo=$(git rev-parse --show-toplevel)
export PRECOMMIT_REPO="$repo"
if node -e '
  const { execFileSync } = require("node:child_process");
  const files = execFileSync("git", ["-C", process.env.PRECOMMIT_REPO, "diff", "--cached", "--no-renames", "--name-only", "-z"])
    .toString().split("\0").filter(Boolean);
  process.exit(files.length > 0 && files.every(file => file.split("/").pop() === "AGENTS.md") ? 0 : 1);
'; then
  printf '%s\n' 'Skipping Playwright and Lighthouse: only AGENTS.md files changed.'
  exit 0
fi

tree=$(git write-tree)
tmp=$(mktemp -d "${TMPDIR:-/tmp/opencode}/personal-website-precommit.XXXXXX")
trap 'rm -rf "$tmp"' EXIT HUP INT TERM

# Export the index tree, not the working tree: unstaged edits cannot affect checks.
git -C "$repo" archive "$tree" | tar -x -C "$tmp"

image=mcr.microsoft.com/playwright:v1.66.1-noble
run_in_snapshot() {
  docker run --rm --init --ipc=host --user "$(id -u):$(id -g)" \
    -v "$tmp:/work" -w /work "$image" "$@"
}

printf '%s\n' 'Pre-commit job 1/2: Playwright'
(cd "$tmp" && npm ci --ignore-scripts && npm run test:docker)

printf '%s\n' 'Pre-commit job 2/2: Lighthouse SEO (must score 100)'
run_in_snapshot sh -c '
  node server.js >/tmp/site-server.log 2>&1 & server_pid=$!
  trap "kill $server_pid 2>/dev/null || true" EXIT HUP INT TERM
  for attempt in $(seq 1 50); do
    if curl -fsS http://127.0.0.1:4173/ >/dev/null 2>&1; then break; fi
    sleep 0.2
  done
  CHROME_PATH=$(find /ms-playwright -type f -name chrome -perm -u+x -print -quit)
  test -n "$CHROME_PATH"
  export CHROME_PATH
  export SEO_URL=http://127.0.0.1:4173/
  export SEO_HTML_PATH=/tmp/lighthouse-seo.html
  export SEO_JSON_PATH=/tmp/lighthouse-seo.json
  export SEO_CHROME_FLAGS="--headless --no-sandbox"
  npm run audit:seo
'
