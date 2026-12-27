'use strict';

const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const script = path.resolve(__dirname, '../scripts/check-staged.sh');

function setup(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pre-commit-test-'));
  const dir = path.join(root, 'repo');
  const bin = path.join(root, 'bin');
  fs.mkdirSync(dir);
  fs.mkdirSync(bin);
  const log = path.join(root, 'commands.log');
  fs.writeFileSync(path.join(bin, 'npm'), `#!/bin/sh
echo "npm $*" >> "${log}"
if [ -f site.txt ]; then
  printf 'snapshot=' >> "${log}"
  tr '\\n' ' ' < site.txt >> "${log}"
  printf '\\n' >> "${log}"
fi
`);
  fs.writeFileSync(path.join(bin, 'docker'), `#!/bin/sh\necho "docker $*" >> "${log}"\n`);
  fs.chmodSync(path.join(bin, 'npm'), 0o755);
  fs.chmodSync(path.join(bin, 'docker'), 0o755);
  spawnSync('git', ['init', '-q', dir]);
  for (const [name, contents] of Object.entries(files)) {
    const target = path.join(dir, name);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, contents);
  }
  spawnSync('git', ['-C', dir, 'add', '-f', '-A']);
  return { dir, root, bin, log };
}

function run(repo, env = {}) {
  return spawnSync('sh', [script], {
    cwd: repo.dir,
    encoding: 'utf8',
    env: { ...process.env, PATH: `${repo.bin}:${process.env.PATH}`, ...env },
  });
}

test('default temporary parent does not depend on /tmp/opencode', () => {
  const repo = setup({ 'site.txt': 'content\n' });
  try {
    fs.writeFileSync(path.join(repo.bin, 'mktemp'), `#!/bin/sh
case "$2" in /tmp/opencode/*) exit 1 ;; esac
exec /usr/bin/mktemp "$@"
`);
    fs.chmodSync(path.join(repo.bin, 'mktemp'), 0o755);
    const result = run(repo, { TMPDIR: '' });
    assert.equal(result.status, 0, result.stderr);
    assert.match(fs.readFileSync(repo.log, 'utf8'), /npm run check:pipeline/);
  } finally {
    fs.rmSync(repo.root, { recursive: true, force: true });
  }
});

test('pre-commit honors TMPDIR and removes its temporary snapshot', () => {
  const repo = setup({ 'site.txt': 'content\n' });
  try {
    const result = run(repo, { TMPDIR: repo.root });
    assert.equal(result.status, 0, result.stderr);
    assert.match(fs.readFileSync(repo.log, 'utf8'), /npm run check:pipeline/);
    assert.deepEqual(fs.readdirSync(repo.root).filter(name => name.startsWith('personal-website-precommit.')), []);
  } finally {
    fs.rmSync(repo.root, { recursive: true, force: true });
  }
});

test('AGENTS.md-only staged changes skip heavyweight checks', () => {
  const repo = setup({ 'AGENTS.md': 'instructions\n' });
  try {
    const result = run(repo);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /only AGENTS\.md files changed/i);
    assert.equal(fs.existsSync(repo.log), false);
  } finally {
    fs.rmSync(repo.root, { recursive: true, force: true });
  }
});

test('mixed staged changes still run Playwright and Lighthouse commands', () => {
  const repo = setup({ 'AGENTS.md': 'instructions\n', 'file with spaces.txt': 'content\n' });
  try {
    const result = run(repo);
    assert.equal(result.status, 0, result.stderr);
    const log = fs.readFileSync(repo.log, 'utf8');
    assert.match(log, /npm run check:pipeline/);
  } finally {
    fs.rmSync(repo.root, { recursive: true, force: true });
  }
});

test('a staged rename from another filename to AGENTS.md still runs heavyweight checks', () => {
  const repo = setup({});
  try {
    fs.writeFileSync(path.join(repo.dir, 'regular.txt'), 'content\n');
    const add = spawnSync('git', ['-C', repo.dir, 'add', 'regular.txt'], { encoding: 'utf8' });
    assert.equal(add.status, 0, add.stderr);
    const commit = spawnSync('git', [
      '-C', repo.dir, '-c', 'user.name=Test', '-c', 'user.email=test@example.com',
      'commit', '-qm', 'seed',
    ], { encoding: 'utf8' });
    assert.equal(commit.status, 0, commit.stderr);
    const rename = spawnSync('git', ['-C', repo.dir, 'mv', 'regular.txt', 'AGENTS.md'], {
      encoding: 'utf8',
    });
    assert.equal(rename.status, 0, rename.stderr);
    const result = run(repo);
    assert.equal(result.status, 0, result.stderr);
    const log = fs.readFileSync(repo.log, 'utf8');
    assert.match(log, /npm run check:pipeline/);
  } finally {
    fs.rmSync(repo.root, { recursive: true, force: true });
  }
});

test('only staged paths determine whether heavyweight checks are skipped', () => {
  const repo = setup({ 'AGENTS.md': 'staged instructions\n' });
  try {
    fs.writeFileSync(path.join(repo.dir, 'unstaged.txt'), 'not staged\n');
    const result = run(repo);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /only AGENTS\.md files changed/i);
    assert.equal(fs.existsSync(repo.log), false);
  } finally {
    fs.rmSync(repo.root, { recursive: true, force: true });
  }
});

test('pre-commit checks staged file contents, not unstaged working-tree edits', () => {
  const repo = setup({ 'site.txt': 'staged contents\n' });
  try {
    fs.writeFileSync(path.join(repo.dir, 'site.txt'), 'unstaged contents\n');
    const result = run(repo);
    assert.equal(result.status, 0, result.stderr);
    const log = fs.readFileSync(repo.log, 'utf8');
    assert.match(log, /npm run check:pipeline/);
    assert.match(log, /snapshot=staged contents/);
    assert.doesNotMatch(log, /unstaged contents/);
  } finally {
    fs.rmSync(repo.root, { recursive: true, force: true });
  }
});
