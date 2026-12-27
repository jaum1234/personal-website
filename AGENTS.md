# Project overview

João Coura's personal portfolio is a static website built with HTML, CSS, and
vanilla JavaScript. It supports Portuguese and English and includes an
interactive terminal-style experience. Playwright tests live in `tests/`;
`server.js` serves the site locally.

# Commands

- Install dependencies: `npm ci` (Node.js 22 or later).
- Start the local server: `./start-server.sh`.
- Run Playwright suite: `npm run test:docker`.
- Run the staged pre-commit checks: `npm run check:precommit`.
- Run the SEO audit against a running local server: `npm run audit:seo`.
- Install git hooks: `npm run hooks:install`.

# Development philosophy

For every feature, enhancement or bug fix, PLAN -> IMPLEMENT -> VERIFY -> REVIEW;
commit all code by the end. IMPLEMENT and VERIFY require independent GPT Luna 6
subagents; the author must not verify their own code. REVIEW requires an
independent GPT-6.1 Terra subagent who did not author the code.

Review `git diff <reference> HEAD`, where `<reference>` is the full hash in
the tracked root file `.last-reviewed-commit`, or the first repository commit
(`git rev-list --max-parents=0 HEAD`) if no review has occurred and the file
does not exist. After each review, record the full hash of the reviewed `HEAD`
in `.last-reviewed-commit` and commit the update. Record the reviewed commit,
not the subsequent commit recording its hash.

## Test retention

Follow [`docs/test-retention.md`](docs/test-retention.md) when deciding which
tests to retain. Never delete tests without first presenting the candidates to
the user and getting their decision, including temporary or newly added tests.

