# OpsForge

OpsForge is a Windows desktop toolkit for IT administrators. It combines safe
Windows administration, security checks, monitoring, automation and offline
utilities in one elevated Electron application.

The project is being rebuilt independently from two upstream tools; see
`docs/upstream-notes.md` for the licence and inventory record.

## Status

Phase 0 (setup) is complete. The repository has the Electron/React desktop
baseline, the Python/FastAPI backend baseline, the design tokens and fonts,
linting and tests, a Windows CI workflow and the test-VM procedure. The app
shell and the admin and utility tools are not built yet; work continues in
`docs/TASKS.md`.

## Documentation

- `docs/PRD.md` — what we build and why
- `docs/ARCHITECTURE.md` — structure and binding architectural rules
- `docs/DESIGN.md` — visual system and components
- `docs/RULES.md` — process, coding, security and testing rules
- `docs/TASKS.md` — the ordered task list
- `docs/TEST_PLAN.md` — what "working" means
- `docs/SECURITY.md` — security requirements
- `docs/DECISIONS.md` — architecture decisions
- `docs/MEMORY.md` — current project state
- `docs/development-setup.md` — local tooling and commands
- `docs/test-vm.md` — the disposable Windows VM procedure

## Prerequisites

- Windows 10 or 11
- Node.js 26.13.1 (see `.node-version`) and pnpm 12.29.0
- Python 3.12 and uv 0.13.15

## Get started

```sh
pnpm install --frozen-lockfile
uv sync --locked
pnpm --filter @opsforge/desktop dev
```

Run the checks from the repository root:

```sh
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test
pnpm --filter @opsforge/desktop build
```

Backend checks:

```sh
uv run --directory backend ruff check .
uv run --directory backend ruff format --check .
uv run --directory backend mypy
uv run --directory backend pytest
```

## Safety

OpsForge runs elevated and can change a real PC. Anything that changes the PC
must use the Action pipeline with a dry run, confirmation, audit records and
undo where possible. Never run destructive tests on a workstation; follow
`docs/test-vm.md` and use only the disposable Windows test VM.
