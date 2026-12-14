#!/usr/bin/env node

import { validateCommitMessage } from './verify-commit.mjs';

const title = process.env.PR_TITLE ?? '';
const result = validateCommitMessage(title);

if (result.valid) {
  process.exitCode = 0;
} else {
  console.error('Pull request title rejected:');
  for (const error of result.errors) {
    console.error(`- ${error}`);
  }
  console.error('\nExample: feat(palette): open with Ctrl+K (TASK-031)');
  process.exitCode = 1;
}
