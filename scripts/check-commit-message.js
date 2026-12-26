#!/usr/bin/env node
'use strict';

const fs = require('node:fs');

const file = process.argv[2];
const message = fs.readFileSync(file, 'utf8');
const newline = message.indexOf('\n');
const title = newline === -1 ? message : message.slice(0, newline);
const rest = newline === -1 ? '' : message.slice(newline);
const match = /^(feat|fix)(\([^)]+\))?(!)?: (.+)$/i.exec(title);

function reject(reason) {
  console.error(`Invalid commit message: ${reason}`);
  console.error('Use "feat: add auth endpoint" or "fix(scope): correct behavior".');
  console.error('For breaking changes use "feat!: ..." or "fix(scope)!: ...".');
  process.exit(1);
}

if (!match || !match[4].trim()) {
  reject('the title must start with feat or fix, optionally followed by a scope and !, then ": " and a description.');
}

if (/^BREAKING[ -]CHANGE:/m.test(rest) && !match[3]) {
  reject('a BREAKING CHANGE footer requires ! after the type or scope.');
}

const description = match[4];
if (!/^[A-Za-z]/.test(description)) {
  reject('the description must start with a lowercase letter.');
}

const normalized = match[1].toLowerCase() + (match[2] || '') +
  (match[3] || '') + ': ' + description[0].toLowerCase() + description.slice(1);

if (normalized !== title) {
  fs.writeFileSync(file, normalized + rest);
  console.error(`Commit message normalized to lowercase:\n  before: ${title}\n  after:  ${normalized}`);
}
