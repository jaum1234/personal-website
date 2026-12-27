const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { root, run, git, fixture } = require("../test-support/git-fixture");

test("push rejects changes added to the review marker commit", (t) => {
  const { repo } = fixture(t);
  fs.writeFileSync(path.join(repo, "index.html"), "reviewed\n");
  git(repo, "add", "index.html");
  git(repo, "commit", "-m", "fix: record reviewed changes.");
  const reviewed = git(repo, "rev-parse", "HEAD");
  fs.writeFileSync(path.join(repo, ".last-reviewed-commit"), `${reviewed}\n`);
  fs.writeFileSync(path.join(repo, "index.html"), "unreviewed\n");
  git(repo, "add", ".last-reviewed-commit", "index.html");
  git(repo, "commit", "-m", "fix: add marker and unreviewed changes.");

  const push = run(repo, "git", ["push", "origin", "master"]);
  assert.notEqual(push.status, 0, "push accepted changes outside the recorded review");
  assert.match(push.stderr, /review marker commit must not contain other changes/);
});

test("push rejects an application change when the unfiltered Playwright suite fails", (t) => {
  const { repo } = fixture(t, {
    playwright: "node -e \"process.exit(process.argv.length > 1 ? 0 : 1)\"",
  });
  fs.writeFileSync(path.join(repo, "index.html"), "changed application\n");
  git(repo, "add", "index.html");
  git(repo, "commit", "-m", "fix: change application.");
  fs.writeFileSync(path.join(repo, ".last-reviewed-commit"), `${git(repo, "rev-parse", "HEAD")}\n`);
  git(repo, "add", ".last-reviewed-commit");
  git(repo, "commit", "-m", "fix: record review.");

  const push = run(repo, "git", ["push", "origin", "master"]);
  assert.notEqual(push.status, 0);
  assert.match(push.stderr, /Playwright tests failed/);
});

test("push rejects changes without a review marker", (t) => {
  const { repo } = fixture(t);
  fs.writeFileSync(path.join(repo, "index.html"), "unreviewed\n");
  git(repo, "add", "index.html");
  git(repo, "commit", "-m", "fix: make unreviewed changes.");

  const push = run(repo, "git", ["push", "origin", "master"]);
  assert.notEqual(push.status, 0);
  assert.match(push.stderr, /dispatch code-review/);
});

test("push rejects a failing Lighthouse audit", (t) => {
  const { repo } = fixture(t, { lighthouse: "node -e \"process.exit(1)\"" });
  fs.writeFileSync(path.join(repo, "index.html"), "reviewed\n");
  git(repo, "add", "index.html");
  git(repo, "commit", "-m", "fix: record reviewed changes.");
  fs.writeFileSync(path.join(repo, ".last-reviewed-commit"), `${git(repo, "rev-parse", "HEAD")}\n`);
  git(repo, "add", ".last-reviewed-commit");
  git(repo, "commit", "-m", "fix: record review.");

  const push = run(repo, "git", ["push", "origin", "master"]);
  assert.notEqual(push.status, 0);
  assert.match(push.stderr, /Lighthouse SEO audit failed/);
});
