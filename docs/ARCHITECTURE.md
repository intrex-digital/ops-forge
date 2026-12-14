# Architecture

> PRD = WHAT + WHY. This document = HOW.
> Companion to `PRD.md`. Items marked **(decision)** are my proposals and should be confirmed.

## Stack

| Layer | Choice |
|---|---|
| Desktop shell | Electron |
| UI | React + TypeScript + Vite |
| Styling | Tailwind CSS |
| Backend (local) | Python 3.12, FastAPI, run as a local sidecar process |
| Windows access | `pywin32`, `psutil`, WMI, registry, PowerShell (through one runner) |
| Local storage | SQLite (audit log, metrics history, profiles, settings) |
| Central database | PostgreSQL (Remote phase only, see Data) |
| Remote agent | Python Windows service (`pywin32`) |
| Remote server | FastAPI + PostgreSQL + browser dashboard (React) |
| Packaging | `electron-builder` (NSIS installer + portable), backend frozen with PyInstaller |

## Core Idea

OpsForge runs **as administrator**, so one mistake can damage the PC. The architecture is built around three things:

1. **Two kinds of tools, kept apart.**
   - *Utility tools* (the 86 IT Tools) run entirely in the UI, offline, and can never touch the PC.
   - *Admin tools* (the 15 Windows tools, security, monitoring, automation) run in the Python backend and change the PC only through the Action pipeline.
2. **One pipeline for every change:** plan, dry run, confirm, apply, audit, undo.
3. **Small trusted surface:** the UI is sandboxed and holds no privileges. Only the backend can touch Windows.

## System Overview

```
┌──────────────────────── OpsForge.exe (elevated) ────────────────────────┐
│                                                                         │
│  Renderer (React, sandboxed)          Electron main                     │
│  ┌───────────────────────┐            ┌─────────────────────────┐       │
│  │ Utility tools (86)    │            │ Window + lifecycle      │       │
│  │ Admin tool screens    │◄─ typed ──►│ Spawns/stops backend    │       │
│  │ Command palette       │   IPC via  │ Windows notifications   │       │
│  └───────────────────────┘   preload  └───────────┬─────────────┘       │
│            │                                      │ start + token       │
│            │ HTTP + WebSocket (127.0.0.1, token)  ▼                     │
│            └────────────────────────►  Python backend (FastAPI)         │
│                                        ┌──────────────────────────┐     │
│                                        │ API → Services → Actions │     │
│                                        │ Collectors (monitoring)  │     │
│                                        └────────────┬─────────────┘     │
│                                                     │                   │
└─────────────────────────────────────────────────────┼───────────────────┘
                                                      ▼
                              Windows (registry, services, WMI, files)
                              SQLite (audit, history, profiles)
```

### Request flow (admin tool)

```
User
 ↓
React screen (features/<tool>)
 ↓
services/ API client (generated from backend OpenAPI)
 ↓
FastAPI route (api/)
 ↓
Service (business logic)
 ↓
Action: plan → dry run → [UI confirm] → apply → audit → undo data
 ↓
Windows API / SQLite
```

### Request flow (utility tool)

```
User → React screen (features/utilities/<tool>) → pure function in utils/ → result
```

No network, no backend call, no audit entry, nothing stored.

## Processes and Trust Boundaries

| Process | Privilege | Trust | Job |
|---|---|---|---|
| Renderer | Elevated token, but **sandboxed**: no Node, no filesystem, no shell | Untrusted | Show UI, run utility tools |
| Electron main | Elevated | Trusted | Window, backend lifecycle, notifications, IPC allow-list |
| Preload | Sandboxed bridge | Trusted | Exposes a minimal typed API to the renderer |
| Python backend | Elevated | Trusted | All admin work, monitoring, SQLite |
| Preview frame | Sandboxed iframe, no scripts | Untrusted | Previews pasted HTML, Markdown, SVG |

**Backend link (decision):** loopback HTTP + WebSocket on `127.0.0.1`, random port per launch, with a random per-launch bearer token handed to the renderer by the main process. The backend rejects any request without the token or from a non-loopback address. This keeps a clean OpenAPI contract and allows live streams for the console, scans and monitoring.

## Module Design

### Action pipeline (the heart of the backend)

Every operation that changes the PC is an `Action`:

```python
class Action(Protocol):
    id: str                      # e.g. "usb.block"
    risk: Literal["low", "medium", "high"]

    def plan(self, params) -> Plan            # what WILL change, no side effects (dry run)
    def apply(self, plan) -> Result           # makes the change
    def undo(self, result) -> None | None     # optional; Restore info recorded at apply time
```

The pipeline runner enforces the order:

1. Validate params.
2. `plan()` returns the preview (shown to the user as the dry run).
3. UI shows confirmation, scaled to `risk`.
4. `apply()` runs; progress and cancel supported where relevant.
5. An audit entry is written **before and after** apply (intent, then outcome).
6. If undoable, undo data is stored with the audit entry.

An Action cannot skip steps. Tools such as USB Guard, Speedup, Users & Groups and Guided Fixes are all Actions, which is how Phase 2's dry run and activity history work everywhere at once.

### Command runner

All PowerShell, CMD and external commands go through a single `runner` module:

- Arguments passed as lists, never built into shell strings.
- Secrets passed by stdin, environment handle or direct API (for example `NetUserSetInfo`), **never on a command line**.
- Output passes through a redaction filter before it reaches logs or the audit table.
- Timeouts, cancellation and process-tree kill built in.

### Audit log

- SQLite, append-only table: time, actor, action id, parameters (redacted), plan summary, outcome, undo reference.
- Each row stores a hash of the previous row, so tampering is detectable **(decision)**.
- Read through the API for the in-app activity history (filter, export).
- Utility tools never write to it.

### Monitoring

- Collector loop (`psutil`, WMI; temperature where available) samples on an interval.
- Live values stream to the UI over WebSocket; history is written to SQLite with rollups (raw → minute → hour) and retention limits.
- Health score is a pure function over recent samples and security findings; it returns the score **and** the reasons.
- Alert rules (low disk, high load, stopped service) evaluate in the collector; Electron main shows the Windows notification.

### Security audit and startup manager

- Each check (firewall, Defender, updates, BitLocker, local admins, open ports) is a read-only `Check` returning findings.
- Each finding may link to a Guided Fix, which is an Action (preview, apply, undo).
- Startup manager disables by moving entries to a restorable backup store, never deleting.

### Automation

- A **profile** is an ordered list of Action ids and parameters, stored in SQLite.
- Running a profile calls the same Action pipeline (dry run available).
- **Scheduler:** Windows Task Scheduler launches a headless entry point, `opsforge-runner run-profile <id>`, which shares the backend code, so schedules work when the UI is closed. Runs are audited with the actor set to the schedule.
- **Reports:** rendered server-side from SQLite data (HTML templates, PDF from the HTML).

### Utility tools (the 86)

- Each tool is a self-contained feature folder: a React screen plus pure functions in `utils/`.
- Registered in one tool registry (id, name, category, keywords) that also feeds the command palette.
- No backend calls, no network, no persistence of inputs. Secret-bearing tools (bcrypt, encrypt/decrypt, HMAC, BIP39, RSA, basic auth, JWT, OTP) keep state in memory only.
- Pasted HTML, Markdown and SVG render only inside a sandboxed `iframe` (`sandbox` with no `allow-scripts`, strict CSP, sanitized input), never through `dangerouslySetInnerHTML` in the main UI.

### Command palette and search

- Built from the tool registry plus an action registry from the backend.
- Local fuzzy search only.

## Data

| Store | Where | Holds |
|---|---|---|
| SQLite | Local, per PC (`%ProgramData%\OpsForge`) | Audit log, metrics history, profiles, schedules, settings, undo data |
| PostgreSQL | Remote server only | Devices, enrolment, command queue, central alerts, aggregated audit, reports |

**PostgreSQL scope (decision):** Phases 1–6 need only SQLite, so the standalone app has no database to install. PostgreSQL appears with the Remote phase (Phase 7) as the central store. Using it earlier would add a service dependency to a portable .exe.

Migrations: Alembic for both stores, versioned and run at startup (SQLite) or deploy time (PostgreSQL).

## Remote (Phase 7)

```
PC ─ Agent (Windows service) ──outbound HTTPS/WSS──► Server (FastAPI) ──► PostgreSQL
                                                          ▲
                                          Browser dashboard (React) ──┘
```

- **Outbound-only agent connection:** PCs never accept inbound connections.
- **Enrolment:** one-time token; then per-device credentials (mutual TLS **(decision)**).
- **Approved actions only:** the server sends an Action id plus params; the agent runs only Actions on its local allow-list, through the same Action pipeline and local audit log.
- **Signed commands:** commands are signed by the server and verified by the agent.
- **Bulk actions:** dry run first on every target, then confirm, then apply; results reported per device.
- **Dashboard auth:** user accounts with roles (viewer, operator, admin), MFA, and an audit trail of who sent what.
- Agent and desktop app share the same Python backend package.

## Folder Structure

Monorepo **(decision)**:

```
opsforge/
├── apps/
│   ├── desktop/                  # Electron + React app
│   │   ├── electron/
│   │   │   ├── main/             # window, backend lifecycle, notifications
│   │   │   └── preload/          # typed, minimal IPC bridge
│   │   └── src/                  # renderer
│   │       ├── app/              # shell, routing, providers, layout
│   │       ├── components/       # reusable UI (Button, Dialog, Table, ConfirmDialog)
│   │       ├── features/         # one folder per tool/feature
│   │       │   ├── usb-guard/
│   │       │   ├── services/
│   │       │   ├── monitoring/
│   │       │   ├── security/
│   │       │   ├── automation/
│   │       │   ├── activity/
│   │       │   ├── palette/
│   │       │   └── utilities/    # the 86 IT Tools, grouped by category
│   │       │       ├── crypto/
│   │       │       ├── converter/
│   │       │       └── ...
│   │       ├── services/         # API client, WebSocket client, IPC wrappers
│   │       ├── lib/              # config, theme, tool registry, framework glue
│   │       ├── types/            # shared TS types (generated + hand-written)
│   │       └── utils/            # pure functions (hashing, parsing, formatting)
│   └── dashboard/                # browser dashboard (Phase 7)
│
├── backend/                      # Python (desktop sidecar, agent, runner share this)
│   └── opsforge/
│       ├── api/                  # FastAPI routes: thin, no business logic
│       ├── services/             # business logic per domain
│       ├── actions/              # Action implementations (usb, cleanup, users, ...)
│       ├── checks/               # read-only security checks
│       ├── collectors/           # monitoring samplers
│       ├── core/                 # action pipeline, runner, audit, redaction, config
│       ├── db/                   # SQLite access, models, Alembic migrations
│       ├── automation/           # profiles, scheduler integration, reports
│       └── cli/                  # headless entry points (opsforge-runner)
│
├── agent/                        # Windows service wrapper (Phase 7)
├── server/                       # Remote server (Phase 7): API, PostgreSQL, migrations
├── packages/
│   └── contract/                 # OpenAPI schema + generated TypeScript client
├── tests/                        # cross-cutting and end-to-end tests
├── docs/                         # PRD.md, ARCHITECTURE.md, ADRs
└── build/                        # electron-builder, PyInstaller, signing config
```

## Architectural Rules

### Separation of concerns

1. UI components must not contain business logic or call Windows or the backend directly.
2. Backend `api/` routes stay thin: validate, call a service, return.
3. Business logic lives in `services/`; Windows and database access live behind them.
4. Reusable UI goes in `components/`; feature-specific UI stays inside its `features/<name>/` folder.
5. Features may use `components/`, `services/`, `lib/`, `types/` and `utils/`, but never import from another feature. Shared code moves to a shared folder first.
6. `utils/` holds pure functions only: no I/O, no state, no side effects.

### Changing the PC

7. Anything that changes the PC **must** be an Action and **must** go through the pipeline. No exceptions, no direct calls.
8. Every Action implements `plan()`, so dry run works everywhere.
9. Every Action that can reasonably be undone stores undo data.
10. Destructive or high-risk Actions require a confirmation in the UI, and the backend refuses to apply without a confirmed plan.
11. Every apply is audited, before and after. Utility tools are never audited and never change the PC.
12. Shell commands go only through `core/runner`. No string-built commands, no `shell=True`.

### Secrets

13. Secrets never appear on a command line, in logs, in the audit log, in URLs or in crash reports.
14. Passwords and keys typed into any tool stay in memory only and are cleared on leaving the tool.
15. License keys and similar values are hidden until the user reveals them, and the reveal is not logged.
16. Redaction runs on all output before it is stored or displayed in logs.

### Electron and UI security

17. `contextIsolation` on, `nodeIntegration` off, `sandbox` on. The renderer has no Node access.
18. The preload exposes a small, typed allow-list of IPC calls; nothing generic like "run any command".
19. The app loads only bundled local content. No remote scripts, no `eval`, strict Content-Security-Policy.
20. Pasted HTML, Markdown and SVG render only in the script-blocked sandboxed frame.
21. Permission requests (camera for the recorder, and so on) are granted only to the tool that needs them.

### Backend access

22. The backend listens only on loopback and requires the per-launch token on every request and WebSocket.
23. Authorization is verified in the backend, never assumed from the UI.
24. The API contract is the OpenAPI schema; the TypeScript client is generated from it and never hand-edited.

### Data

25. SQLite schema changes ship as migrations. Never edit tables by hand.
26. History and logs have retention limits so local storage cannot grow without bound.
27. The audit log is append-only; the app never edits or deletes entries.
28. The UI never reads the database directly; it goes through the API.

### Reliability and safety

29. Long operations (scans, cleanup, size analysis) are cancellable, report progress and never block the UI.
30. Delete operations check a protected-path list, resolve junctions and symlinks first, and never follow them.
31. Cleanup of leftovers or caches runs only after the related process has exited.
32. Errors are returned as structured codes plus a user-readable message; never show raw stack traces in the UI.

### Remote (Phase 7)

33. Agents only make outbound connections.
34. Agents run only allow-listed, signed Actions.
35. Bulk actions always dry-run first.
36. The server never stores device secrets in plain text.

### Quality

37. Each fix listed in the PRD has an automated test.
38. Utility tools have unit tests against known vectors (hashes, conversions, parsers).
39. Actions are tested on `plan()` without side effects, and on `apply()` and `undo()` against a Windows test VM.
40. Dependencies are pinned and scanned; the app and agent are code-signed.

## Packaging and Deployment

- **Desktop:** `electron-builder` produces an NSIS installer and a portable .exe, both with the manifest set to `requireAdministrator`. The Python backend is frozen with PyInstaller and bundled as an extra resource that Electron main launches.
- **Updates:** installer edition supports signed auto-update **(decision)**; portable updates by replacing the file.
- **Agent:** MSI or installer registering a Windows service, with enrolment token entered at install or by silent switch.
- **Server and dashboard:** containerized (FastAPI, PostgreSQL, reverse proxy with TLS) and deployed on infrastructure the company controls.
- **Signing:** all executables are code-signed to limit SmartScreen and antivirus friction.

## Phase Mapping

| Phase | Architecture delivered |
|---|---|
| 1 | Electron shell, backend lifecycle, IPC contract, tool registry, command palette |
| 2 | Action pipeline, audit log, activity history UI, dry run |
| 3–5 *(open)* | Windows tools and utility toolkit on top of the pipeline; monitoring and security |
| 6 | Profiles, runner CLI, Task Scheduler integration, reports |
| 7 | Agent, server, PostgreSQL, browser dashboard |

## Open Decisions

1. Confirm the Action pipeline and audit log being built in Phase 1–2 before any admin tool is rebuilt.
2. Confirm PostgreSQL is used only for the Remote phase.
3. Confirm loopback HTTP between the UI and backend (alternative: named pipe).
4. Confirm monorepo layout and package manager (pnpm and uv suggested).
5. Confirm the signing certificate and auto-update approach.
6. Define what is in Phases 3–5.
