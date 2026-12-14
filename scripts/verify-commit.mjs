#!/usr/bin/env node

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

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
const CONVENTIONAL_COMMIT = new RegExp(
  `^(?<type>${ALLOWED_TYPES.join('|')})(?:\\((?<scope>[a-z0-9][a-z0-9-]*)\\))?(?<breaking>!)?: (?<subject>\\S.*)$`,
);
const TASK_REFERENCE = / \(TASK-\d{3}[a-z]?\)$/;
const GENERATED_MERGE_OR_REVERT =
  /^(Merge (?:branch|pull request|remote-tracking branch) |Revert ")/;
const MAX_HEADER_LENGTH = 100;

/**
 * Validate a commit message against the repository's Conventional Commits and
 * task-reference rules.
 *
 * @param {string} message Full commit message, including any comment lines.
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateCommitMessage(message) {
  const lines = message
    .split(/\r?\n/)
    .filter((line) => !line.trimStart().startsWith('#'))
    .map((line) => line.trimEnd());
  const header = lines.find((line) => line.trim().length > 0) ?? '';

  if (GENERATED_MERGE_OR_REVERT.test(header)) {
    return { valid: true, errors: [] };
  }

  const errors = [];
  if (!header) {
    errors.push('The commit message is empty.');
  } else {
    if (header.length > MAX_HEADER_LENGTH) {
      errors.push(`Keep the first line at ${MAX_HEADER_LENGTH} characters or fewer.`);
    }

    const taskReference = TASK_REFERENCE.exec(header);
    const headerWithoutTask = taskReference ? header.slice(0, taskReference.index) : header;
    const match = CONVENTIONAL_COMMIT.exec(headerWithoutTask);
    if (!match) {
      errors.push(
        'Use "type(scope): subject" with a listed type: feat, fix, docs, style, refactor, perf, test, build, ci, chore or revert.',
      );
    } else if (match.groups.subject.endsWith('.')) {
      errors.push('Do not end the subject with a period.');
    }

    if (!TASK_REFERENCE.test(header)) {
      errors.push('End the first line with the task reference, for example " (TASK-002)".');
    }
  }

  return { valid: errors.length === 0, errors };
}

function main() {
  const messagePath = process.argv[2];
  if (!messagePath) {
    console.error('Usage: node scripts/verify-commit.mjs <commit-message-file>');
    process.exitCode = 1;
    return;
  }

  let message;
  try {
    message = readFileSync(messagePath, 'utf8');
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    console.error(`Could not read the commit message: ${detail}`);
    process.exitCode = 1;
    return;
  }

  const result = validateCommitMessage(message);
  if (result.valid) {
    return;
  }

  console.error('Commit message rejected:');
  for (const error of result.errors) {
    console.error(`- ${error}`);
  }
  console.error('\nExample: feat(palette): open with Ctrl+K (TASK-031)');
  process.exitCode = 1;
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : '';
if (invokedPath === fileURLToPath(import.meta.url)) {
  main();
}
