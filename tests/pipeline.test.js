'use strict';

const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.resolve(__dirname, '..');

test('the shared pipeline runs Node tests, Playwright, and Lighthouse as fail-fast commands', () => {
  const pipeline = fs.readFileSync(path.join(root, 'scripts/check-pipeline.sh'), 'utf8');
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.match(pipeline, /npm ci --ignore-scripts/);
  assert.match(pipeline, /^set -eu$/m);
  assert.match(pipeline, /npm run test:unit/);
  assert.equal(pkg.scripts['test:unit'], 'node --test tests/pipeline.test.js tests/pre-commit.test.js tests/commit-message.test.js');
  assert.match(pipeline, /npm run test:docker/);
  assert.match(pipeline, /npm run audit:seo:docker/);
  assert.equal(pkg.scripts['audit:seo:docker'], './scripts/audit-seo-docker.sh');
  const lighthouse = fs.readFileSync(path.join(root, 'scripts/audit-seo-docker.sh'), 'utf8');
  assert.match(lighthouse, /mcr\.microsoft\.com\/playwright:v1\.66\.1-noble/);
  assert.match(lighthouse, /npm run audit:seo/);
  assert.match(lighthouse, /SEO_URL=http:\/\/127\.0\.0\.1:4173\//);
});

test('push and pull request workflows use the documented shared pipeline command', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const workflow = fs.readFileSync(path.join(root, '.github/workflows/quality.yml'), 'utf8');
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  assert.equal(pkg.scripts['check:pipeline'], './scripts/check-pipeline.sh');
  assert.match(workflow, /push:/);
  assert.match(workflow, /pull_request:/);
  assert.match(workflow, /name: Node tests[\s\S]*?run: npm run test:unit/);
  assert.match(workflow, /name: Playwright[\s\S]*?run: npm run test:docker/);
  assert.match(workflow, /name: Lighthouse SEO[\s\S]*?run: npm run audit:seo:docker/);
  assert.doesNotMatch(workflow, /run: npm run check:pipeline/);
  assert.match(readme, /npm run check:pipeline/);
  assert.match(readme, /separate[\s\S]*steps/i);
});

test('Playwright discovers browser specs but not Node test-runner files', () => {
  const playwright = path.join(root, 'node_modules/.bin/playwright');
  const result = spawnSync(playwright, ['test', '--list'], { cwd: root, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /profile\.spec\.js/);
  assert.match(result.stdout, /modes\.spec\.js/);
  assert.doesNotMatch(result.stdout, /(?:pre-commit|pipeline|commit-message)\.test\.js/);
});
