const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { root, run, git, fixture } = require("../test-support/git-fixture");

test("fixture subprocesses ignore inherited Git repository paths", (t) => {
  const { repo } = fixture(t);
  const result = run(repo, "git", ["rev-parse", "--absolute-git-dir"], {
    env: {
      GIT_DIR: path.join(root, ".git"),
      GIT_WORK_TREE: root,
      GIT_INDEX_FILE: path.join(root, ".git", "index"),
    },
  });
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout.trim(), path.join(repo, ".git"));
});

test("deployment change detection compares the entire push for relevant paths", (t) => {
  const { repo } = fixture(t);
  const script = path.join(root, "scripts/has-deployment-changes.sh");
  const before = git(repo, "rev-parse", "HEAD");
  const check = (base, head) => {
    const result = run(repo, "sh", [script, base, head]);
    assert.equal(result.status, 0, result.stderr);
    return result.stdout.trim();
  };

  fs.writeFileSync(path.join(repo, "README.md"), "documentation\n");
  git(repo, "add", "README.md");
  git(repo, "commit", "-m", "fix: add readme.");
  const docs = git(repo, "rev-parse", "HEAD");
  assert.equal(check(before, docs), "false");

  fs.mkdirSync(path.join(repo, "src"));
  fs.writeFileSync(path.join(repo, "src", "app.js"), "application\n");
  git(repo, "add", "src");
  git(repo, "commit", "-m", "feat: add application.");
  const app = git(repo, "rev-parse", "HEAD");
  fs.writeFileSync(path.join(repo, "README.md"), "more documentation\n");
  git(repo, "add", "README.md");
  git(repo, "commit", "-m", "fix: update readme.");
  assert.equal(check(docs, git(repo, "rev-parse", "HEAD")), "true");
  assert.equal(check(app, git(repo, "rev-parse", "HEAD")), "false");
  assert.equal(check("0000000000000000000000000000000000000000", app), "true");

  fs.writeFileSync(path.join(repo, "vercel.json"), "{}\n");
  git(repo, "add", "vercel.json");
  git(repo, "commit", "-m", "fix: configure deployment.");
  assert.equal(check(app, git(repo, "rev-parse", "HEAD")), "true");
  git(repo, "rm", "src/app.js");
  git(repo, "commit", "-m", "fix: remove application.");
  assert.equal(check("HEAD^", "HEAD"), "true");
  fs.mkdirSync(path.join(repo, ".github", "workflows"), { recursive: true });
  fs.writeFileSync(path.join(repo, ".github", "workflows", "ci.yml"), "name: CI\n");
  git(repo, "add", ".github/workflows");
  git(repo, "commit", "-m", "fix: add workflow.");
  assert.equal(check("HEAD^", "HEAD"), "false");
  assert.notEqual(run(repo, "sh", [script, "invalid-ref", "HEAD"]).status, 0);
});
