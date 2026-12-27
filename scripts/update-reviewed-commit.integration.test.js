const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { root, run, git, fixture } = require("../test-support/git-fixture");

test("review helper records the reviewed commit and pushes it", (t) => {
  const { repo, remote } = fixture(t);
  fs.writeFileSync(path.join(repo, "index.html"), "reviewed\n");
  git(repo, "add", "index.html");
  git(repo, "commit", "-m", "fix: record reviewed changes.");
  const reviewed = git(repo, "rev-parse", "HEAD");

  const result = run(repo, path.join(root, "scripts/update-reviewed-commit.sh"), []);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(git(remote, "show", "master:.last-reviewed-commit"), reviewed);
});

test("review helper refuses to overwrite an existing marker change", (t) => {
  const { repo } = fixture(t);
  fs.writeFileSync(path.join(repo, ".last-reviewed-commit"), "pending change\n");

  const result = run(repo, path.join(root, "scripts/update-reviewed-commit.sh"), []);
  assert.notEqual(result.status, 0);
  assert.equal(fs.readFileSync(path.join(repo, ".last-reviewed-commit"), "utf8"), "pending change\n");
});
