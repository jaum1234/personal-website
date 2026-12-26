# Project overview

João Coura's personal portfolio is a static website built with HTML, CSS, and
vanilla JavaScript. It supports Portuguese and English and includes an
interactive terminal-style experience. Playwright tests live in `tests/`;
`server.js` serves the site locally.

# Commands

- Install dependencies: `npm ci` (Node.js 22 or later).
- Start the local server: `./start-server.sh`.
- Run commit-message tests: `npm run test:commit-message`.
- Run Playwright suite: `npm run test:docker`.
- Run the staged pre-commit checks: `npm run check:precommit`.
- Run the SEO audit against a running local server: `npm run audit:seo`.
- Install git hooks: `npm run hooks:install`.

# Development philosophy

Every new feature, feature enhancement or bug fix must pass through a PLAN -> IMPLEMENT -> VERIFY -> REVIEW cycle. By the end of the cycle, all code must be committed.

Implementation and verification phases must be done by independent subagents, each using GPT Luna 6 as model. The code author must never verify their own code. 

Review phase is where the code review takes place. It must also be done by an independent subagent, using GPT-6.1 Terra as model. To fetch diff, run `git fetch origin master` and `git diff origin/master HEAD`. The review subagent must not be the author of the code being reviewed.

