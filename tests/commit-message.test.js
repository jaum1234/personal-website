'use strict';

const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

const script = path.resolve(__dirname, '../scripts/check-commit-message.js');

function check(message) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'commit-message-test-'));
  const file = path.join(dir, 'message');
  try {
    fs.writeFileSync(file, message);
    const result = spawnSync(process.execPath, [script, file], { encoding: 'utf8' });
    return { ...result, message: fs.readFileSync(file, 'utf8') };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test('accepts valid types, scopes and breaking changes without changing the message', () => {
  for (const message of [
    'feat: add auth endpoint\n',
    'fix(auth): handle tokens\n\nMore details.\n',
    'feat(api)!: change endpoint\n\nBREAKING CHANGE: clients must migrate\n',
  ]) {
    const result = check(message);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.message, message);
    assert.equal(result.stderr, '');
  }
});

test('normalizes the type and first description letter and reports the change', () => {
  const result = check('FEAT(auth)!: Add OAuth support\n\nKeep Body Case.\n');
  assert.equal(result.status, 0);
  assert.equal(result.message, 'feat(auth)!: add OAuth support\n\nKeep Body Case.\n');
  assert.match(result.stderr, /normalized to lowercase/);
  assert.match(result.stderr, /before: FEAT/);
  assert.match(result.stderr, /after:  feat/);
});

test('rejects unsupported or malformed titles and unmarked breaking footers', () => {
  for (const message of [
    'chore: update dependencies',
    'add auth endpoint',
    'feat:add endpoint',
    'fix: ',
    'feat: 123',
    'fix: change API\n\nBREAKING CHANGE: migration required\n',
    'feat: change API\n\nBREAKING-CHANGE: migration required\n',
  ]) {
    const result = check(message);
    assert.notEqual(result.status, 0, message);
    assert.match(result.stderr, /Invalid commit message/);
    assert.match(result.stderr, /feat.*fix/s);
    assert.equal(result.message, message);
  }
});
