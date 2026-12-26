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

# Commit conventions

The `.githooks/commit-msg` hook runs `scripts/check-commit-message.js`. Commit
titles must use `feat` or `fix`, with an optional scope and breaking-change
marker: `feat(scope)!: description`. The description must start with a letter;
the hook normalizes the type and the description's first letter to lowercase.
Examples: `feat: add contact link`, `fix(nav): correct focus`, and
`feat!: change navigation`.

A `BREAKING CHANGE:` or `BREAKING-CHANGE:` footer requires `!` after the type
or scope. Install the hooks with `npm run hooks:install`.

# Development philosophy

1. Plan the work and present the plan to the user before implementation.
2. Implement using test-driven development: **RED → GREEN → Refactor**. First
   write a failing test, then make it pass, then refactor while keeping tests
   passing.
3. Implementation must always be performed by a **Luna 6 subagent**.
4. If planning is delegated to a subagent, use **GPT-6.1 Terra** as that
   subagent's model.
