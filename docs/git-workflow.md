# Git Workflow

> Companion to `RULES.md`. This records how the repository is configured and
> what the protected branch requires.

## Branches

- `main` is protected. Work happens on a feature branch and reaches `main` only
  through a pull request.
- Name a branch for its task, for example
  `feat/task-031-command-palette` or `chore/task-002-git-config`.
- One task belongs on one branch and, where practical, in one pull request.
  Split a task into `TASK-045a`, `TASK-045b` before starting if it does not fit.

## Local setup

Enable the committed commit-message hook once per clone:

```sh
git config core.hooksPath .githooks
```

The hook runs `scripts/verify-commit.mjs`. Test it directly with:

```sh
node --test scripts/verify-commit.test.mjs
```

## Commit messages

Every commit uses Conventional Commits and names its task:

```text
<type>(<scope>): <subject> (TASK-XXX)
```

- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`,
  `ci`, `chore`, `revert`.
- The scope is optional and lowercase, for example `usb-guard`, `palette` or
  `backend`.
- The subject is sentence case, has no trailing period and ends with
  `(TASK-XXX)`. A split task uses `(TASK-045a)`.
- Git-generated merge commits and `Revert "..."` commits are allowed unchanged.
- Put the *why* in the body when it is not obvious. Do not put secrets in a
  message.

Squash merges must use the pull-request title as the commit header, so the PR
title follows the same format.

## Pull requests

Use `.github/pull_request_template.md`. A PR states the task and PRD
requirement, how it was tested, and includes light- and dark-theme screenshots
for UI work. Keep one logical change per PR.

## Continuous integration

`.github/workflows/ci.yml` runs on a pull request or a push to `main`:

- **commit-message** validates the pull request title against the same
  Conventional Commits and task-reference rules as the local hook.
- **desktop** runs pnpm install with the lockfile, lint, format check, type
  check, tests and the desktop build.
- **backend** runs `uv sync --locked`, Ruff check, Ruff format check, mypy and
  pytest.

The desktop, backend and title jobs run on `windows-latest`. Node is taken from
`.node-version`; pnpm and uv are pinned to the versions in `packageManager` and
the workflow. GitHub Actions are pinned to commit SHAs with the release tag in
a comment. Update those SHAs and tags together and review the release notes
before changing them.

## Branch protection notes

Configure these in GitHub under **Settings → Branches** (or repository rulesets):

- Protect `main` against direct pushes, force pushes and deletion.
- Require a pull request before merging, with at least one approving review.
- Dismiss stale approvals when new commits are pushed.
- Require all conversations to be resolved before merging.
- Require the status checks `commit-message`, `desktop` and `backend` to pass.
- Do not allow bypassing the above settings for administrators. The repository
  owner keeps a documented emergency process instead.
- Prefer squash merging so each PR contributes one Conventional Commit. Keep
  the PR title in the required format.
- Enable secret scanning and push protection when the repository plan supports
  it, and require the secret-scanning check.

The local hook only helps the author. Branch protection and CI are the
enforcement points, because a hook can be skipped with `--no-verify`.
