#!/bin/sh
set -eu

before=$1
after=$2

# A new branch has no previous commit; compare against the empty tree.
case "$before" in
  *[!0]*) ;;
  *) before=$(git hash-object -t tree /dev/null) ;;
esac

if git diff --quiet --no-renames "$before" "$after" -- src/ vercel.json .github/workflows/; then
  echo false
else
  status=$?
  if [ "$status" -ne 1 ]; then
    exit "$status"
  fi
  echo true
fi
