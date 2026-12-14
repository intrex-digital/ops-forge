# Architecture Decisions

> This file records important technical decisions so they are not changed by accident, by a person or by an AI.
> Companion to `PRD.md`, `ARCHITECTURE.md`, `DESIGN.md`, `RULES.md` and `TASKS.md`.

## How to Use This File

**Status meanings**

| Status | Meaning | What the AI must do |
|---|---|---|
| **Accepted** | Stated by the project owner in the original spec or confirmed since | Follow it. Never change or work around it. |
| **Proposed** | A recommendation made while writing the project documents; not yet confirmed | Follow it, but flag it for confirmation if it is in the way. |
| **Pending** | Not decided yet | Do not decide it silently. Ask. |
| **Superseded** | Replaced by a later decision | Ignore, keep for history. |

**Rules**

1. Do not change, bypass or reinterpret an Accepted decision. If it blocks the work, stop and ask.
2. A Proposed decision becomes Accepted only when the project owner confirms it. Update its status and date when that happens.
3. To change a decision, add a new ADR that supersedes the old one (give the old one the status "Superseded by ADR-0XX"). Never edit history or delete an ADR.
4. Every new technical choice that affects structure, security, dependencies or data needs an ADR before it is built (see `RULES.md`, Before Coding).
5. If a decision here conflicts with another document, point it out and ask. Do not resolve it silently.

**ADR template**

```
## ADR-0XX: Title
Status: Accepted | Proposed | Pending | Superseded by ADR-0YY
Date: YYYY-MM-DD

Decision:
What we decided.

Reason:
Why.

Alternatives considered:
What else we looked at and why not.

Consequences:
What this means for the work (benefits, costs, constraints).
```

## Decision Index

| ADR | Decision | Status |
|---|---|---|
| 001 | Build OpsForge as a Windows .exe from two source repos | Accepted |
| 002 | Electron + React + TypeScript + Vite + Tailwind for the shell and UI | Accepted |
| 003 | Python for the backend | Accepted |
| 004 | PostgreSQL as the database | Accepted |
| 005 | SQLite for local storage | Accepted |
| 006 | PostgreSQL is used only in the Remote phase | Proposed |
| 007 | Keep all 15 Windows tools and rebuild all 86 IT Tools | Accepted |
| 008 | Utility tools run offline and never change the PC | Accepted |
| 009 | Pasted HTML, Markdown and SVG render only in a locked-down frame | Accepted |
| 010 | Passwords and keys typed into tools are never saved | Accepted |
| 011 | Portable and installer editions, both run elevated | Accepted |
| 012 | Dark and light themes, confirmations, admin indicator and audit log | Accepted |
| 013 | Feature areas and phase numbers from the spec | Accepted |
| 014 | Scheduler uses Windows Task Scheduler; remote agent is a Windows service | Accepted |
| 015 | Utility tools are written in TypeScript and run in the UI | Proposed |
| 016 | Every change to the PC goes through one Action pipeline | Proposed |
| 017 | Append-only, hash-chained audit log in SQLite | Proposed |
| 018 | Sandboxed renderer with a minimal typed IPC allow-list | Proposed |
| 019 | Python backend as a local sidecar over loopback HTTP with a per-launch token | Proposed |
| 020 | FastAPI, Pydantic and a generated TypeScript client | Proposed |
| 021 | Use Windows APIs first; all commands go through one runner | Proposed |
| 022 | Monorepo with pnpm and uv | Proposed |
| 023 | Alembic migrations for every database | Proposed |
| 024 | Remote: outbound-only agent, signed commands, allow-listed Actions | Proposed |
| 025 | Scheduled runs use a headless runner CLI | Proposed |
| 026 | Monitoring history stored locally with rollups and retention | Proposed |
| 027 | Design system: IBM Plex, teal-blue accent, tokens, the change boundary | Proposed |
| 028 | Packaging: electron-builder and PyInstaller, signed builds | Proposed |
| 029 | Git workflow, Conventional Commits and a Windows test VM | Proposed |
| 030 | Document precedence and phase plan | Proposed |
| 031 | Reuse of code from the two source repos | Superseded by ADR-034 |
| 032 | Bengali language support in the interface | Pending |
| 033 | Code signing certificate and auto-update service | Pending |
| 034 | Rebuild upstream tools without copying source code | Proposed |

---

## ADR-001: Build OpsForge as a Windows .exe from two source repos
Status: Accepted
Date: 2026-12-15

Decision:
Build a Windows-based .exe called OpsForge using two GitHub repositories as the base: `agentTequila/windows-power-tool` and `CorentinTh/it-tools` (it-tools.tech).

Reason:
Together they cover administrator tasks and everyday technical utilities. One app replaces several separate tools.

Alternatives considered:
Keeping two separate apps; a web-only version.

Consequences:
Both source projects are inputs, not constraints. Their features are rebuilt inside OpsForge's own architecture (see ADR-031 for code reuse).

---

## ADR-002: Electron + React + TypeScript + Vite + Tailwind for the shell and UI
Status: Accepted
Date: 2026-12-15

Decision:
The frontend shell and UI use Electron, React, TypeScript, Vite and Tailwind CSS.

Reason:
Stated in the project spec. Electron gives a native Windows window and packaging; React and TypeScript suit a large tool-based UI; Tailwind fits a token-based design system.

Alternatives considered:
Not evaluated; the stack was specified by the project owner.

Consequences:
UI code is TypeScript in strict mode. No other UI framework is introduced.

---

## ADR-003: Python for the backend
Status: Accepted
Date: 2026-12-15

Decision:
The backend is written in Python.

Reason:
Stated in the project spec. Python has strong Windows libraries (`pywin32`, `psutil`, WMI) suited to administration work.

Alternatives considered:
Not evaluated; specified by the project owner.

Consequences:
All Windows access and monitoring live in Python. Python 3.12 with type hints (see `RULES.md`).

---

## ADR-004: PostgreSQL as the database
Status: Accepted
Date: 2026-12-15

Decision:
PostgreSQL is the project's database.

Reason:
Stated in the project spec.

Alternatives considered:
Not evaluated; specified by the project owner.

Consequences:
See ADR-006 for where it is used.

---

## ADR-005: SQLite for local storage
Status: Accepted
Date: 2026-12-15

Decision:
SQLite is used for local storage on each PC where needed (for example monitoring history).

Reason:
Stated in the project spec. SQLite needs no server and works with a portable .exe.

Alternatives considered:
Not evaluated; specified by the project owner.

Consequences:
Local data lives in `%ProgramData%\OpsForge`. See ADR-017 and ADR-026.

---

## ADR-006: PostgreSQL is used only in the Remote phase
Status: Proposed
Date: 2026-12-15

Decision:
Phases 1 to 6 use SQLite only. PostgreSQL is introduced in Phase 7 as the central database for the remote server (devices, command queue, alerts, aggregated audit).

Reason:
The standalone app, especially the portable .exe, should not need a database service installed. A central database only makes sense once multiple PCs report to a server.

Alternatives considered:
- PostgreSQL embedded or installed with the desktop app: adds a service dependency and breaks portability.
- PostgreSQL for everything from Phase 1: heavy for a single-PC tool.

Consequences:
The local app has no database to install. The server (Phase 7) is the only component that needs PostgreSQL. **Needs your confirmation**, because the spec lists PostgreSQL without saying where.

---

## ADR-007: Keep all 15 Windows tools and rebuild all 86 IT Tools
Status: Accepted
Date: 2026-12-15

Decision:
All 15 Windows Power Tool tools are kept with their listed fixes. All 86 tools on it-tools.tech are rebuilt inside OpsForge.

Reason:
Stated in the project spec.

Alternatives considered:
Shipping a subset first. Not chosen by the project owner.

Consequences:
Scope is fixed at 15 + 86 tools. Each listed fix is a testable requirement. `TASKS.md` covers all of them.

---

## ADR-008: Utility tools run offline and never change the PC
Status: Accepted
Date: 2026-12-15

Decision:
The 86 utility tools work offline, never change the PC, and need no confirmation or audit entry.

Reason:
Stated in the project spec. It keeps harmless tools frictionless and keeps the audit log meaningful.

Alternatives considered:
Auditing every tool use. Rejected in the spec.

Consequences:
Utility tools never call the backend (see ADR-015), never write audit entries, and make no network requests.

---

## ADR-009: Pasted HTML, Markdown and SVG render only in a locked-down frame
Status: Accepted
Date: 2026-12-15

Decision:
Pasted HTML, Markdown and SVG are previewed only in a locked-down frame where scripts cannot run.

Reason:
Stated in the project spec. OpsForge runs as administrator, so a script in pasted content could be dangerous.

Alternatives considered:
Rendering in the main UI with sanitization only. Not safe enough for an elevated app.

Consequences:
A sandboxed iframe component with no `allow-scripts` and a strict CSP is required, with a test proving scripts cannot run. Nothing renders untrusted content outside it.

---

## ADR-010: Passwords and keys typed into tools are never saved
Status: Accepted
Date: 2026-12-15

Decision:
Passwords and keys typed into the utility tools are never saved.

Reason:
Stated in the project spec.

Alternatives considered:
Remembering recent values for convenience. Rejected.

Consequences:
Secret values stay in memory only and clear when leaving the tool. The same principle applies to the admin tools: secrets never reach a command line or a log.

---

## ADR-011: Portable and installer editions, both run elevated
Status: Accepted
Date: 2026-12-15

Decision:
OpsForge ships as a portable .exe and an installer edition. Both run elevated.

Reason:
Stated in the project spec. Most administration tasks need administrator rights.

Alternatives considered:
Running unelevated and requesting elevation per action. Not chosen.

Consequences:
Both builds use a `requireAdministrator` manifest. Because the whole app is elevated, safety design is a priority (see ADR-016 and ADR-018).

---

## ADR-012: Dark and light themes, confirmations, admin indicator and audit log
Status: Accepted
Date: 2026-12-15

Decision:
Dark and light themes, confirmations, an admin indicator and an audit log are part of the product.

Reason:
Stated in the project spec.

Alternatives considered:
None recorded.

Consequences:
See ADR-016, ADR-017 and ADR-027 for how these are built.

---

## ADR-013: Feature areas and phase numbers from the spec
Status: Accepted
Date: 2026-12-15

Decision:
The new feature areas are Monitoring, Security, Automation (Phase 6) and Remote (Phase 7), plus cross-cutting features: search and command palette (Phase 1), activity history (Phase 2) and dry run (Phase 2).

Reason:
Stated in the project spec.

Alternatives considered:
None recorded.

Consequences:
Phases 1, 2, 6 and 7 keep their numbers. Other phases are in ADR-030.

---

## ADR-014: Scheduler uses Windows Task Scheduler; remote agent is a Windows service
Status: Accepted
Date: 2026-12-15

Decision:
Scheduled profiles run through Windows Task Scheduler. The remote agent is a Windows service.

Reason:
Stated in the project spec. Both are native Windows mechanisms that work when the UI is closed.

Alternatives considered:
A custom scheduler inside the app, which only works while the app runs.

Consequences:
See ADR-025 (headless runner) and ADR-024 (remote agent design).

---

## ADR-015: Utility tools are written in TypeScript and run in the UI
Status: Proposed
Date: 2026-12-15

Decision:
The 86 utility tools are implemented as TypeScript pure functions with React screens, running in the renderer. They do not call the Python backend.

Reason:
They are offline, harmless and instant. Running them in the UI keeps them away from the privileged backend, matches the original IT Tools (a web app), and keeps the boundary between "looks" and "changes" absolute.

Alternatives considered:
- Implementing them in Python behind the API: adds latency and puts untrusted input near the privileged process.

Consequences:
The utility folder is independent of backend code. A few tools needing data (MAC vendor lookup) bundle it locally.

---

## ADR-016: Every change to the PC goes through one Action pipeline
Status: Proposed
Date: 2026-12-15

Decision:
Anything that changes the PC is an `Action` with `plan()` (dry run), `apply()` and, where possible, `undo()`, run by one pipeline: validate, plan, confirm, apply, audit.

Reason:
The app is elevated. One enforced path gives dry run, confirmation, audit and undo everywhere at once, so no tool can skip them.

Alternatives considered:
- Each tool implementing its own safeguards: inconsistent and easy to bypass.

Consequences:
Phase 2 must be finished and reviewed before any admin tool is built. The backend refuses to apply without a confirmed plan.

---

## ADR-017: Append-only, hash-chained audit log in SQLite
Status: Proposed
Date: 2026-12-15

Decision:
The audit log is an append-only SQLite table where each row includes a hash of the previous row.

Reason:
An audit log is only useful if tampering is detectable.

Alternatives considered:
- Plain table: simpler but silently editable.
- Windows Event Log: harder to read, filter and export inside the app.

Consequences:
The app never edits or deletes audit rows. A verify function checks the chain. The log is stored locally; the remote phase aggregates it centrally.

---

## ADR-018: Sandboxed renderer with a minimal typed IPC allow-list
Status: Proposed
Date: 2026-12-15

Decision:
`contextIsolation` on, `nodeIntegration` off, `sandbox` on. The preload exposes only a small typed allow-list. No generic "run command" or "read file" bridge. Only bundled local content, strict CSP.

Reason:
The process is elevated, so a compromised renderer must not be able to do anything useful.

Alternatives considered:
Enabling Node in the renderer for convenience. Rejected as unsafe.

Consequences:
UI code reaches the PC only through the backend, which enforces the rules.

---

## ADR-019: Python backend as a local sidecar over loopback HTTP with a per-launch token
Status: Proposed
Date: 2026-12-15

Decision:
Electron starts the Python backend as a child process. The UI talks to it over HTTP and WebSocket on `127.0.0.1`, on a random port, with a random bearer token created at launch. The backend rejects non-loopback requests and any request without the token.

Reason:
A clean API contract, streaming for consoles, scans and monitoring, and easy testing.

Alternatives considered:
- Named pipe: slightly smaller surface but weaker tooling and harder to test.
- Electron main process doing the admin work: would mix privileged logic into Electron and lose Python's Windows libraries.

Consequences:
The backend must not be reachable from other machines or other local processes without the token. **Needs your confirmation** (open decision in `ARCHITECTURE.md`).

---

## ADR-020: FastAPI, Pydantic and a generated TypeScript client
Status: Proposed
Date: 2026-12-15

Decision:
The backend uses FastAPI with Pydantic models. The OpenAPI schema is the contract, and the TypeScript client is generated from it into `packages/contract`. The generated client is never edited by hand.

Reason:
Typed requests and responses on both sides, automatic validation, built-in WebSocket support.

Alternatives considered:
Flask or a hand-written API client: less validation, more drift.

Consequences:
API changes start in the backend models, then the client is regenerated.

---

## ADR-021: Use Windows APIs first; all commands go through one runner
Status: Proposed
Date: 2026-12-15

Decision:
Prefer direct Windows APIs (`pywin32`, WMI, registry) over parsing console output. When a command is unavoidable, run it through `core/runner` with an argument list. Never use `shell=True`, never build command strings.

Reason:
Direct APIs are more reliable, and keeps secrets such as passwords off command lines (a stated PRD fix). A single runner centralizes timeouts, cancellation, tree-kill and redaction.

Alternatives considered:
Calling PowerShell and CMD directly from each tool: simpler per tool, but unsafe and inconsistent.

Consequences:
The Console tool is the one place a user-driven shell runs, and it still goes through the runner with secrets redacted from logs.

---

## ADR-022: Monorepo with pnpm and uv
Status: Proposed
Date: 2026-12-15

Decision:
One repository containing `apps/desktop`, `apps/dashboard`, `backend`, `agent`, `server`, `packages/contract`, `docs` and `build`. pnpm manages JavaScript packages; uv manages Python.

Reason:
The desktop app, backend, agent and server share contracts and code. One repository keeps them in step.

Alternatives considered:
Separate repositories per component: more overhead keeping contracts in sync.

Consequences:
CI builds and tests all parts together. Tool choice is open to change if you prefer others.

---

## ADR-023: Alembic migrations for every database
Status: Proposed
Date: 2026-12-15

Decision:
Both the SQLite and PostgreSQL schemas change only through Alembic migrations. Never edit tables by hand.

Reason:
Reproducible, reviewable schema history across installed copies and servers.

Alternatives considered:
Ad hoc schema creation in code.

Consequences:
SQLite migrations run at app start-up; PostgreSQL migrations run at deploy time.

---

## ADR-024: Remote uses an outbound-only agent, signed commands and allow-listed Actions
Status: Proposed
Date: 2026-12-15

Decision:
Agents only make outbound connections to the server. Enrolment uses one-time tokens, then per-device credentials with mutual TLS. The server signs commands; the agent verifies them and runs only Actions on its local allow-list, through the same Action pipeline and local audit log. Bulk actions always dry-run first. Dashboard users have roles (viewer, operator, admin) and MFA.

Reason:
A remote tool that runs elevated actions on many PCs is a high-value attack target. This limits what a stolen credential or a compromised server can do.

Alternatives considered:
- Inbound connections to agents: opens ports on every PC.
- Free-form remote command execution: far too powerful.

Consequences:
The agent can never run arbitrary commands. New remote capabilities must be added to the allow-list deliberately.

---

## ADR-025: Scheduled runs use a headless runner CLI
Status: Proposed
Date: 2026-12-15

Decision:
Task Scheduler launches `opsforge-runner run-profile <id>`, a headless entry point sharing the backend code. Profiles run through the Action pipeline, and scheduled runs are audited with the schedule as the actor.

Reason:
Schedules must run when the UI is closed, with the same safety rules as manual runs.

Alternatives considered:
Starting the whole UI for each scheduled run: heavy and fragile.

Consequences:
The backend package must work without Electron.

---

## ADR-026: Monitoring history stored locally with rollups and retention
Status: Proposed
Date: 2026-12-15

Decision:
Monitoring samples go to SQLite, rolled up (raw, minute, hour) with retention limits. Live values stream over WebSocket and are not stored raw forever.

Reason:
Gives useful trends without unbounded growth on a PC.

Alternatives considered:
Storing every sample indefinitely.

Consequences:
Retention limits are configurable. Remote history lives in PostgreSQL only for aggregated data.

---

## ADR-027: Design system: IBM Plex, teal-blue accent, tokens and the change boundary
Status: Proposed
Date: 2026-12-15

Decision:
IBM Plex Sans for the interface and IBM Plex Mono for data, both bundled locally. A teal-blue accent with full light and dark token sets. Components use tokens only. A visible "change boundary" (read-only, changes this PC, offline utility markers and risk levels) runs through every tool page. Lucide icons.

Reason:
Consistent look, offline-safe fonts, and a design that makes the difference between harmless and PC-changing actions obvious. Full details are in `DESIGN.md`.

Alternatives considered:
Inter with an indigo accent (the generic default); loading fonts from a CDN (breaks offline use).

Consequences:
**Needs your confirmation** of fonts and accent, or supply brand colours and fonts to replace them.

---

## ADR-028: Packaging with electron-builder and PyInstaller, signed builds
Status: Proposed
Date: 2026-12-15

Decision:
`electron-builder` produces the NSIS installer and the portable .exe, both with a `requireAdministrator` manifest. The Python backend is frozen with PyInstaller and bundled as an extra resource. All executables are code-signed.

Reason:
Standard, well-supported route for a Windows Electron app with a Python sidecar. Signing reduces SmartScreen and antivirus friction for an administrator tool.

Alternatives considered:
Requiring Python to be installed on each PC: fragile and unfriendly to the portable edition.

Consequences:
Build and signing setup is part of Phase 8; a packaging smoke test runs from Phase 0. See ADR-033 for open signing questions.

---

## ADR-029: Git workflow, Conventional Commits and a Windows test VM
Status: Proposed
Date: 2026-12-15

Decision:
Feature branches, small commits, Conventional Commits with the task ID, pull requests with tests and screenshots. All destructive tests (cleanup, user deletion, USB blocking, service changes) run only on a snapshotted Windows test VM, never on a developer's machine.

Reason:
Keeps history readable and protects real machines while building a tool that deliberately changes them.

Alternatives considered:
Committing directly to main; testing on developer machines.

Consequences:
CI runs on a Windows runner. The VM procedure is documented in Phase 0.

---

## ADR-030: Document precedence and phase plan
Status: Proposed
Date: 2026-12-15

Decision:
When documents disagree: `PRD.md` decides what, `ARCHITECTURE.md` decides how, `DESIGN.md` decides appearance, `RULES.md` decides process, and this file records why. Phases 1, 2, 6 and 7 follow the spec. Phases 0 (setup), 3 (Windows admin tools), 4 (utility toolkit), 5 (monitoring and security) and 8 (packaging and release) are added by us.

Reason:
Your spec defined only four phase numbers, but the build needs a foundation, the tool work and a release step.

Alternatives considered:
Renumbering the spec's phases.

Consequences:
**Needs your confirmation** of the contents of Phases 3 to 5.

---

## ADR-031: Reuse of code from the two source repos
Status: Superseded by ADR-034
Date: 2026-12-15

Decision:
Not decided. Until the licences are reviewed (TASK-004), treat both repos as references for behaviour, not as code to copy.

Reason:
IT Tools is, as far as I know, under GPL-3.0, and the Windows Power Tool's licence has not been checked. Copying code could force the licence of OpsForge. This must be checked before any code is reused.

Alternatives considered:
- Reuse code directly (only if licences allow it and you accept the terms).
- Rebuild everything from the behaviour description (safe, more work).

Consequences:
Until decided, rebuild from behaviour and the spec, and do not paste code from either repo. This also affects ADR-007 and the final licence audit in Phase 8.

---

## ADR-032: Bengali language support in the interface
Status: Pending
Date: 2026-12-15

Decision:
Not decided whether the interface needs Bengali text or translation.

Reason:
It would change font stacks, line heights, text layout and how strings are stored.

Alternatives considered:
English only; English plus Bengali; a full translation system.

Consequences:
Until decided, keep all interface text in one place (not hard-coded in components) so a translation layer can be added later.

---

## ADR-033: Code signing certificate and auto-update service
Status: Pending
Date: 2026-12-15

Decision:
Not decided which certificate type and which update mechanism to use.

Reason:
Depends on budget, distribution method and whether the installer edition updates itself.

Alternatives considered:
Standard or extended-validation certificate; auto-update through a self-hosted server or a release service; manual updates only.

Consequences:
Needed before Phase 8. The portable edition updates by replacing the file.

---

## ADR-034: Rebuild upstream tools without copying source code
Status: Proposed
Date: 2026-12-15

Decision:
Do not copy code, tests, assets or documentation wording from either upstream
repository into OpsForge. Rebuild all 15 Windows tools and all 86 utility tools
independently from the PRD, observed behaviour, public standards and
independently written tests. Supersedes ADR-031.

Reason:
The licence review found that IT Tools is GPL-3.0 and Windows Power Tool is
PolyForm Noncommercial 1.0.0. Copying IT Tools code would impose GPL-3.0 terms
on the distributed combined work. The PolyForm licence permits noncommercial
use only and is not a licence we can rely on for a product aimed at managed IT
service providers. The two licences cannot be combined for reuse, so rebuilding
keeps the licence choice for OpsForge open and avoids copying code that the
project may not be able to distribute.

Alternatives considered:
- Reuse both codebases and publish OpsForge under GPL-3.0. Still blocked by the
  Windows Power Tool's noncommercial restriction.
- Reuse only IT Tools under GPL-3.0. Makes OpsForge a GPL-3.0 distribution and
  requires a deliberate owner and legal decision.
- Reuse only Windows Power Tool. Not permitted for commercial use without
  separate permission from its licensor.

Consequences:
All tools need independent implementations and tests. Upstream repositories
remain behavioural references only. `docs/upstream-notes.md` records the
licences and snapshot commits. A future reuse request needs owner approval, a
licence review and a superseding ADR. This decision is Proposed until the owner
confirms it; the implementation follows the safe no-reuse path meanwhile.
