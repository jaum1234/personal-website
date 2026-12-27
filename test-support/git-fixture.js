const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");

function run(cwd, command, args, options = {}) {
  const env = { ...process.env, ...options.env };
  // Git hooks inherit repository-local variables; fixtures need their own repositories.
  for (const name of [
    "GIT_ALTERNATE_OBJECT_DIRECTORIES", "GIT_CONFIG", "GIT_CONFIG_PARAMETERS",
    "GIT_CONFIG_COUNT", "GIT_OBJECT_DIRECTORY", "GIT_DIR", "GIT_WORK_TREE",
    "GIT_IMPLICIT_WORK_TREE", "GIT_GRAFT_FILE", "GIT_INDEX_FILE",
    "GIT_NO_REPLACE_OBJECTS", "GIT_REPLACE_REF_BASE", "GIT_PREFIX",
    "GIT_SHALLOW_FILE", "GIT_COMMON_DIR",
  ]) {
    delete env[name];
  }
  const result = spawnSync(command, args, { cwd, encoding: "utf8", ...options, env });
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

module.exports = { root, run, git, fixture };
