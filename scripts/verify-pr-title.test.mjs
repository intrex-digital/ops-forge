import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const scriptPath = fileURLToPath(new URL('./verify-pr-title.mjs', import.meta.url));

function runWithTitle(title) {
  return spawnSync(process.execPath, [scriptPath], {
    encoding: 'utf8',
    env: { ...process.env, PR_TITLE: title },
  });
}

test('accepts a valid pull request title', () => {
  const result = runWithTitle('feat(palette): open with Ctrl+K (TASK-031)');

  assert.equal(result.status, 0, result.stderr);
});

test('rejects a pull request title without a task reference', () => {
  const result = runWithTitle('feat(palette): open with Ctrl+K');

  assert.equal(result.status, 1);
  assert.match(result.stderr, /task reference/);
});

test('rejects a missing pull request title', () => {
  const result = runWithTitle('');

  assert.equal(result.status, 1);
  assert.match(result.stderr, /empty/);
});
