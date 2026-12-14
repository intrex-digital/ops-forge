# Project Memory

> Current state of the project. Read this at the start of every session, after `RULES.md`.
> `DECISIONS.md` = permanent decisions. `MEMORY.md` = where we are right now.
> Update this file at the end of every task (see "How to Update This File").

**Last updated:** 2026-12-15
**Project:** OpsForge
**Stage:** Phase 0 complete; Phase 1 next

## Current Status

Phase 0 (setup) is complete. The monorepo skeleton, workspaces, upstream inventory and the Electron/React/Vite desktop baseline exist. pnpm manages `apps/desktop`, `apps/dashboard` and `packages/contract`; uv manages the `backend` package. Lockfiles are committed and local environments are installed. The upstream licence review is complete: both repositories are reference material only, with no code reuse (ADR-034, proposed). `docs/upstream-notes.md` lists all 15 Windows tools and all 86 IT Tools and the gaps each must close. The desktop app opens an empty window from the built renderer, with strict TypeScript, working path aliases, locked-down Electron defaults, the light/dark design tokens mapped into Tailwind, IBM Plex fonts bundled offline, and ESLint, Prettier and Vitest configured. The Python backend has its package layout, a passing Ruff, mypy strict and pytest setup, and a minimal FastAPI app with `/health`. A Windows CI workflow covers both packages and pull-request titles.

The project is waiting on the owner's confirmation of the proposed items listed under "Waiting for Owner Decisions". Phase 0 can proceed without those answers.

## Completed

- Project specification gathered: tech stack, 15 Windows tools, 86 IT Tools, new features and phase numbers 1, 2, 6 and 7.
- `PRD.md` written (what and why).
- `ARCHITECTURE.md` written (how it works, folder structure, 40 architectural rules).
- `DESIGN.md` written (visual system, components, UX states).
- `RULES.md` written (AI and developer rulebook).
- `TASKS.md` written (195 tasks across Phases 0 to 8).
- `DECISIONS.md` written (34 decisions: 14 accepted, 17 proposed, 2 pending, 1 superseded).
- `TEST_PLAN.md` written (252 tests across 32 areas, fix verification matrix, PRD success-criteria traceability).
- **TASK-001**: Created the monorepo skeleton from `ARCHITECTURE.md` and recorded the project documents under `docs/`.
- **TASK-002**: Added `.gitignore`, `.gitattributes`, the Conventional Commits hook and tests, the pull-request template and `docs/git-workflow.md`.
- **TASK-003**: Set up the pnpm and uv workspaces, pinned pnpm 12.29.0, generated both lockfiles and documented the setup.
- **TASK-004**: Reviewed both upstream licences and recorded the no-code-reuse decision in `docs/upstream-notes.md` and ADR-034.
- **TASK-005**: Inventoried the 15 Windows Power Tool tools and 86 IT Tools, with current behaviour and required fixes.
- **TASK-006**: Initialized the Electron 45, React 19, TypeScript and Vite desktop app; the built app opens an empty local window.
- **TASK-007**: Added strict separate Node and web TypeScript projects with `@/` and `@main/` path aliases.
- **TASK-008**: Locked down Electron: context isolation, no Node integration, sandbox, navigation and new-window denial, permission denial, and a strict production CSP. Runtime checks confirmed no Node globals and blocked remote fetch/navigation.
- **TASK-009**: Configured Tailwind 4 with the design tokens and type scale. Verified light/dark token values at runtime, corrected the border-strong and destructive-button contrast, and documented the verification.
- **TASK-010**: Bundled IBM Plex Sans (400, 500, 600) and IBM Plex Mono (400, 500) from Latin subsets; runtime checks confirmed all five faces load from local files.
- **TASK-011**: Configured ESLint with type-aware TypeScript and React hooks rules, Prettier, and Vitest. The initial Vitest and commit-hook tests, lint, type check and format check all pass.
- **TASK-012**: Initialized the Python backend package with Hatchling, Ruff, mypy strict and pytest; the package metadata test passes.
- **TASK-013**: Added the minimal FastAPI app with a Pydantic `/health` response and a passing TestClient test; API docs pages are disabled.
- **TASK-014**: Added `.github/workflows/ci.yml` with commit-message, desktop and backend jobs on Windows runners, pinned Actions, lockfile installs and the local checks.
- **TASK-015**: Documented the clean-snapshot, per-test checkpoint and revert procedure for the Windows test VM in `docs/test-vm.md`.
- **TASK-016**: Reviewed Phase 0 from a fresh clone. pnpm and uv installed from the lockfiles; desktop lint, format, type check, tests and build passed; backend Ruff, mypy and pytest passed; the built Electron window opened. Updated `README.md` for the repository entry point.

## Current Task

None.

## Next Step

Start **TASK-017**: Electron main starts and stops the Python backend on a random loopback port with a per-launch token and crash restart.

Suggested order inside Phase 0: TASK-001 to TASK-005 (repository, Git, workspaces, licences, inventory of the two source repos), then frontend and backend setup, then CI and the test VM.

## Progress

| Phase | Tasks | Done |
|---|---|---|
| Phase 0: Setup | 16 | 16 |
| Phase 1: Shell, backend link and command palette | 17 | 0 |
| Phase 2: Action pipeline, audit log, activity history and dry run | 18 | 0 |
| Phase 3: Windows admin tools (15) | 47 | 0 |
| Phase 4: Utility toolkit (86 tools) | 34 | 0 |
| Phase 5: Monitoring and security | 20 | 0 |
| Phase 6: Automation | 13 | 0 |
| Phase 7: Remote management | 19 | 0 |
| Phase 8: Packaging and release | 11 | 0 |
| **Total** | **195** | **16** |

## Waiting for Owner Decisions

These are open. Do not decide them silently; ask.

1. **Contents of Phases 3 to 5.** The spec defined only Phases 1, 2, 6 and 7. Phases 0, 3, 4, 5 and 8 were proposed (`TASKS.md`, ADR-030).
2. **MVP and Out of Scope** sections of `PRD.md` are proposals, marked "to confirm". The PRD's Open Questions also ask for the first target users and the number of machines the first release should support.
3. **ADR-006:** use PostgreSQL only in Phase 7 (the spec lists PostgreSQL without saying where).
4. **ADR-019:** loopback HTTP with a per-launch token between UI and backend (alternative: named pipe).
5. **ADR-027 and `DESIGN.md`:** IBM Plex fonts and the teal-blue accent, or supply brand colours, fonts and a logo.
6. **ADR-022:** monorepo with pnpm and uv (open to other tools).
7. **ADR-034 (proposed):** confirm that no code from either upstream repository will be reused. The licence review is complete: IT Tools is GPL-3.0; Windows Power Tool is PolyForm Noncommercial 1.0.0.
8. **ADR-032 (pending):** whether the interface needs Bengali text support.
9. **ADR-033 (pending):** code-signing certificate and auto-update approach (needed before Phase 8).
10. Confirm every remaining **Proposed** ADR, or change it with a superseding ADR.
11. **Test plan questions** (`TEST_PLAN.md`, Open Questions): supported Windows versions, portable data location, timing targets, profile failure behaviour, remote command expiry, and a USB test device.

## Known Issues and Risks

- **Phase 3 is large** (47 tasks) and touches destructive operations. It must not start until Phase 2 (Action pipeline) passes its review.
- **No test VM exists yet.** The snapshot and revert procedure is documented in `docs/test-vm.md`, but the VM must be provisioned before the first `+V` test.
- **The preload bridge is not configured yet.** `electron-vite` therefore warns about a missing preload config; TASK-020 adds the typed allow-list.
- **The production CSP is intentionally narrow.** It allows only `'self'` for connections and no frames. TASK-017/TASK-018 must add the loopback backend origin to `connect-src`, and TASK-100 must open a tightly scoped path for the sandboxed preview frame.
- **CI has not run on GitHub yet.** The workflow YAML and local equivalents pass, but the first push or pull request must confirm the pinned Actions and `windows-latest` runner setup. Branch protection still has to be applied in GitHub settings.

## Project Facts to Keep in Mind

- OpsForge is a Windows .exe that runs **as administrator**; safety comes before speed.
- Two kinds of tools: **admin tools** (change the PC, always through the Action pipeline) and **utility tools** (86, offline, UI-only, never change the PC).
- Secrets never go on a command line, in a log, or into storage.
- Stack: Electron + React + TypeScript + Vite + Tailwind; Python backend; SQLite locally; PostgreSQL (see ADR-004 and ADR-006).
- Work one task at a time, in order, with tests, review and a commit that includes the task ID.

## Session Log

| Date | What happened |
|---|---|
| 2026-12-15 | Wrote `PRD.md`, `ARCHITECTURE.md`, `DESIGN.md`, `RULES.md`, `TASKS.md`, `DECISIONS.md`, this file and `TEST_PLAN.md`. No code written. |
| 2026-12-15 | TASK-001: created the monorepo skeleton. |
| 2026-12-15 | TASK-002: configured Git, commit checking and the PR template; enabled `core.hooksPath=.githooks` locally. |
| 2026-12-15 | TASK-003: set up pnpm 12.29.0 and uv 0.13.15 workspaces with committed lockfiles. |
| 2026-12-15 | TASK-004: reviewed both upstream licences and chose the no-code-reuse path (ADR-034). |
| 2026-12-15 | TASK-005: inventoried both upstream apps and mapped the PRD fixes to current gaps. |
| 2026-12-15 | TASK-006: added the Electron/React/Vite desktop baseline and verified the local window through the DevTools target list. |
| 2026-12-15 | TASK-007: configured strict TypeScript projects and path aliases; type check and build pass. |
| 2026-12-15 | TASK-008: locked down Electron navigation, permissions and CSP; production and dev runtime probes passed. |
| 2026-12-15 | TASK-009: added Tailwind 4 and design tokens; corrected border and on-danger contrast and verified all tested semantic pairs. |
| 2026-12-15 | TASK-010: bundled the five IBM Plex font faces locally and verified them at runtime. |
| 2026-12-15 | TASK-011: configured ESLint, Prettier and Vitest; lint, type check, tests and format check pass. |
| 2026-12-15 | TASK-012: initialized the Python package and configured Ruff, mypy strict and pytest; all checks pass. |
| 2026-12-15 | TASK-013: added the FastAPI `/health` endpoint with a Pydantic model and TestClient test; Ruff, mypy and pytest pass. |
| 2026-12-15 | TASK-014: added the Windows CI workflow, PR-title check and pinned Actions; local equivalents pass and the workflow YAML parses. |
| 2026-12-15 | TASK-015: documented the Windows test VM baseline, snapshots, revert procedure and safety limits. |
| 2026-12-15 | TASK-016: fresh-clone review passed for desktop and backend; built Electron window verified; README updated; Phase 0 complete. |

## How to Update This File

At the end of every task or session, the AI or developer must:

1. Move the finished task's work into **Completed** (one line, include the task ID).
2. Update **Current Task** and **Next Step**.
3. Update the **Progress** table counts and the `[x]` marks in `TASKS.md`.
4. Add new problems to **Known Issues and Risks**, and remove ones that are fixed.
5. Move answered questions out of **Waiting for Owner Decisions** and record the outcome in `DECISIONS.md`.
6. Add one line to the **Session Log**.
7. Update **Last updated** and **Stage**.

Keep this file short and current. Permanent decisions belong in `DECISIONS.md`, not here.
