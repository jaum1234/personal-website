#!/bin/sh
set -eu

repo=$(pwd)
image=mcr.microsoft.com/playwright:v1.66.1-noble
docker run --rm --init --ipc=host --user "$(id -u):$(id -g)" \
  -v "$repo:/work" -w /work "$image" sh -c '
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
