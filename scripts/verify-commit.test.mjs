import assert from 'node:assert/strict';
import test from 'node:test';

import { validateCommitMessage } from './verify-commit.mjs';

const ALLOWED_TYPES = [
  'feat',
  'fix',
  'docs',
  'style',
  'refactor',
  'perf',
  'test',
  'build',
  'ci',
  'chore',
  'revert',
];

test('accepts a Conventional Commit with a scope and task reference', () => {
  const result = validateCommitMessage('feat(palette): open with Ctrl+K (TASK-031)');

  assert.deepEqual(result, { valid: true, errors: [] });
});

test('accepts every allowed commit type', () => {
  for (const type of ALLOWED_TYPES) {
    const result = validateCommitMessage(`${type}: keep the tree green (TASK-002)`);
    assert.equal(result.valid, true, `${type} should be accepted`);
  }
});

test('accepts a breaking change marker and a split task reference', () => {
  const result = validateCommitMessage('feat(api)!: require a token (TASK-045a)');

  assert.equal(result.valid, true);
});

test('ignores Git comment lines and leading blank lines', () => {
  const result = validateCommitMessage(
    '\n# Please enter the commit message\nchore(git): add the hook (TASK-002)\n',
  );

  assert.equal(result.valid, true);
});

test('accepts Git-generated merge and revert commits', () => {
  assert.equal(validateCommitMessage('Merge branch "main"').valid, true);
  assert.equal(validateCommitMessage('Revert "feat: add a screen"').valid, true);
});

test('rejects a message with no task reference', () => {
  const result = validateCommitMessage('feat: open with Ctrl+K');

  assert.equal(result.valid, false);
  assert.match(result.errors.join(' '), /task reference/);
});

test('rejects an unknown type', () => {
  const result = validateCommitMessage('update: change the colours (TASK-009)');

  assert.equal(result.valid, false);
  assert.match(result.errors.join(' '), /type\(scope\): subject/);
});

test('rejects a missing space after the colon', () => {
  const result = validateCommitMessage('fix:missing space (TASK-002)');

  assert.equal(result.valid, false);
});

test('rejects a subject ending with a period', () => {
  const result = validateCommitMessage('docs: explain the hook. (TASK-002)');

  assert.equal(result.valid, false);
  assert.match(result.errors.join(' '), /period/);
});

test('rejects an empty message', () => {
  const result = validateCommitMessage('# comment only\n');

  assert.equal(result.valid, false);
  assert.match(result.errors.join(' '), /empty/);
});

test('rejects a first line longer than the limit', () => {
  const result = validateCommitMessage(`docs: ${'a'.repeat(100)} (TASK-002)`);

  assert.equal(result.valid, false);
  assert.match(result.errors.join(' '), /100 characters/);
});
