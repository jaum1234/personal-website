# Project overview

João Coura's personal portfolio is a static website built with HTML, CSS, and
vanilla JavaScript. It supports Portuguese and English and includes an
interactive terminal-style experience. `server.js` serves the site locally.

# Automated tests

- Treat application code in `src/` as non-trivial code requiring automated
  tests. Place unit and integration tests beside their implementation files,
  using the implementation filename as the test filename prefix.
- Place end-to-end browser tests under `e2e/`, and name each file after the main
  behavior it tests (for example, `language-switching.spec.js`).
- Changes outside `src/` do not require automated tests; verify them with
  appropriate deterministic checks instead.
- Store custom agent skills in `.agents/skills/`.

# Commands

- Install dependencies: `npm ci` (Node.js 22 or later).
- Start the local server: `./start-server.sh`.
- Run the Playwright suite during local development: `npm run test:docker`.
  Do not use `npm run test` for local development.
- Run the staged pre-commit checks: `npm run check:precommit`.
- Run the SEO audit against a running local server: `npm run audit:seo`.
- Install git hooks: `npm run hooks:install`.

# Continuous integration

- Integrate worthwhile increments into the mainline frequently, while the branch
  is healthy; do not wait for the entire feature to be complete.
- Keep incomplete features unavailable to users. Prefer connecting the
  user-facing keystone interface last; use feature flags when the work cannot
  otherwise be hidden easily or needs a selective rollout.
- Maintain comprehensive automated tests alongside application changes in
  `src/`. Prefer test-driven development there, and keep the branch's tests
  passing before integration.
- Before every push, dispatch an independent reviewer using the `code-review`
  skill to review the changes between remote `master` and local `master`.
  Define the deterministic checks for any trivial local-only helper changes in
  the review request; the review subagent must run them and report their results.
  Fix every concern identified by the review and verify the fixes before pushing.
  A push is blocked while any review concern remains unresolved.
  For trivial local-only helper changes, commit and push after the review passes
  and the checks succeed, without waiting for further user approval.

# Review tracking

Review `git diff <reference> HEAD`, where `<reference>` is the full hash in
the tracked root file `.last-reviewed-commit`, or the first repository commit
(`git rev-list --max-parents=0 HEAD`) if no review has occurred and the file
does not exist. After each review, record the full hash of the reviewed `HEAD`
in `.last-reviewed-commit` and commit the update. Record the reviewed commit,
not the subsequent commit recording its hash.

