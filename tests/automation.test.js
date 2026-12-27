const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");

function run(cwd, command, args, options = {}) {
  const result = spawnSync(command, args, { cwd, encoding: "utf8", ...options });
  if (result.error) throw result.error;
  return result;
}

function git(cwd, ...args) {
  const result = run(cwd, "git", args);
  assert.equal(result.status, 0, result.stderr);
  return result.stdout.trim();
}

function fixture(t, {
  playwright = "node -e \"process.exit(0)\"",
  lighthouse = "node -e \"process.exit(0)\"",
} = {}) {
  const base = fs.mkdtempSync(path.join(os.tmpdir(), "website-automation-"));
  t.after(() => fs.rmSync(base, { recursive: true, force: true }));
  const remote = path.join(base, "remote.git");
  const repo = path.join(base, "repo");
  fs.mkdirSync(repo);
  git(base, "init", "--bare", "--initial-branch=master", remote);
  git(repo, "init", "--initial-branch=master");
  git(repo, "config", "user.name", "Test User");
  git(repo, "config", "user.email", "test@example.com");
  git(repo, "config", "commit.gpgsign", "false");
  git(repo, "remote", "add", "origin", remote);
  fs.writeFileSync(path.join(repo, "package.json"), JSON.stringify({
    name: "push-fixture",
    version: "1.0.0",
    scripts: { "test:docker": playwright, "audit:seo:docker": lighthouse },
  }));
  fs.writeFileSync(path.join(repo, "package-lock.json"), JSON.stringify({
    name: "push-fixture", version: "1.0.0", lockfileVersion: 3,
    requires: true, packages: { "": { name: "push-fixture", version: "1.0.0" } },
  }));
  fs.writeFileSync(path.join(repo, ".last-reviewed-commit"), "initial\n");
  fs.mkdirSync(path.join(repo, "scripts"));
  fs.copyFileSync(path.join(root, "scripts/check-commit-message.js"), path.join(repo, "scripts/check-commit-message.js"));
  git(repo, "add", ".");
  git(repo, "commit", "-m", "Initial");
  git(repo, "push", "-u", "origin", "master");
  const hooks = path.join(base, "hooks");
  fs.mkdirSync(hooks);
  fs.copyFileSync(path.join(root, ".githooks/pre-push"), path.join(hooks, "pre-push"));
  fs.copyFileSync(path.join(root, ".githooks/commit-msg"), path.join(hooks, "commit-msg"));
  fs.chmodSync(path.join(hooks, "pre-push"), 0o755);
  fs.chmodSync(path.join(hooks, "commit-msg"), 0o755);
  git(repo, "config", "core.hooksPath", hooks);
  return { repo, remote };
}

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
  fs.writeFileSync(path.join(repo, ".github", "workflows", "quality.yml"), "name: quality\n");
  git(repo, "add", ".github/workflows");
  git(repo, "commit", "-m", "fix: add workflow.");
  assert.equal(check("HEAD^", "HEAD"), "false");
  assert.notEqual(run(repo, "sh", [script, "invalid-ref", "HEAD"]).status, 0);
});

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

test("review helper refuses to overwrite an existing marker change", (t) => {
  const { repo } = fixture(t);
  fs.writeFileSync(path.join(repo, ".last-reviewed-commit"), "pending change\n");

  const result = run(repo, path.join(root, "scripts/update-reviewed-commit.sh"), []);
  assert.notEqual(result.status, 0);
  assert.equal(fs.readFileSync(path.join(repo, ".last-reviewed-commit"), "utf8"), "pending change\n");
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
