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

Every new feature, feature enhancement or bug fix must pass through a PLAN -> IMPLEMENT -> VERIFY -> REVIEW cycle. By the end of the cycle, all code must be committed.

Implementation and verification phases must be done by independent subagents, each using GPT Luna 6 as model. The code author must never verify their own code. 

Review phase is where the code review takes place. It must also be done by an independent subagent, using GPT-6.1 Terra as model. The review subagent must not be the author of the code being reviewed.

Review the changes from the last reviewed commit through the current `HEAD`.
The last reviewed commit is recorded as a full commit hash in the tracked
`.last-reviewed-commit` file at the repository root. If that file does not
exist because no review has taken place yet, use the first repository commit
as the reference (`git rev-list --max-parents=0 HEAD`). Inspect the changes
with `git diff <reference> HEAD`.

After each code review, record the full hash of the `HEAD` that was reviewed
in `.last-reviewed-commit` and commit that update. Record the reviewed
commit, not the later commit that records the hash, so future reviews can
include any changes made after the review.

## Test retention

Follow [`docs/test-retention.md`](docs/test-retention.md) when deciding which
tests to retain. Never delete tests without first presenting the candidates to
the user and getting their decision, including temporary or newly added tests.

