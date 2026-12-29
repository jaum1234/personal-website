# Project overview

João Coura's personal portfolio is a static website built with HTML, CSS, and
vanilla JavaScript. It supports Portuguese and English and includes an
interactive terminal-style experience. `server.js` serves the site locally.

# Commands

- Install dependencies: `npm ci` (Node.js 22 or later).
- Start the local server: `./start-server.sh`.
- Run the Playwright suite during local development: `npm run test:docker`.
  Do not use `npm run test` for local development.
- Run the staged pre-commit checks: `npm run check:precommit`.
- Run the SEO audit against a running local server: `npm run audit:seo`.
- Install git hooks: `npm run hooks:install`.

# Tests

- Place end-to-end tests in the root `e2e/` directory.
- Place unit and integration tests alongside their corresponding implementation,
  using the same base name with `.unit.*` or `.integration.*` respectively
  (for example, `widget.js` and `widget.unit.js`).
- Do not create a separate root `tests/` directory.

# Pushes

Before every push, dispatch an independent agent to review the changes being
pushed, and wait for its findings. Update .last.reviewed.commit with the last commit hash that was reviewed and approved.

