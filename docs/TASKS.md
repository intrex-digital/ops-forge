# Tasks

> Never ask the AI to build the whole application in one prompt. Work one task at a time.
> Companion to `PRD.md`, `ARCHITECTURE.md`, `DESIGN.md` and `RULES.md`.

## How to Work

```
TASK-001
   ↓
Implement
   ↓
Test
   ↓
Review
   ↓
Mark complete
   ↓
TASK-002
```

1. **Pick the next unchecked task** in order. Do not skip ahead and do not start two tasks at once.
2. **Read** `RULES.md` and the relevant parts of the PRD, architecture and design documents. Inspect the existing code.
3. **Plan** in a few lines. Larger tasks need an approved plan first (see `RULES.md`, Before Coding).
4. **Implement** only what the task says. Do not touch unrelated files.
5. **Test.** Run the tests, type checks and linters. Fix failures before moving on. Destructive tests run only on the Windows test VM.
6. **Review** against the Definition of Done in `RULES.md`. Check both themes, all UI states and keyboard use for any UI work.
7. **Commit** with the task ID: `feat(usb-guard): confirm before blocking (TASK-095)`.
8. **Mark complete** (`[x]`) only after review passes. Then start the next task.

### Task rules

- A task should fit in one pull request and be small enough to review in one sitting. If it is bigger, split it into `TASK-045a`, `TASK-045b` and so on before starting.
- If a task depends on something that is not finished, stop and say so. Do not work around it.
- If the work reveals a missing task, a wrong requirement or a conflict between documents, add or flag it. Do not quietly change scope.
- Every phase ends with a review task. A phase is complete only when its review task passes.
- Phases 2 and 3 are strictly ordered: no admin tool is built before the Action pipeline (Phase 2) passes its review.

### Status markers

| Marker | Meaning |
|---|---|
| `[ ]` | Not started |
| `[~]` | In progress (only one at a time) |
| `[x]` | Done and reviewed |
| `[!]` | Blocked (add the reason on the line below) |

### Prompt template

```
Work on TASK-XXX only: "<task text>".
Read RULES.md and the relevant parts of PRD.md, ARCHITECTURE.md and DESIGN.md first.
Inspect the existing code and reuse what exists.
Give me a short plan, then implement.
Run the tests, type checks and linters, and report the results.
Do not start the next task. Do not change unrelated files.
```

## Phases

Phases 1, 2, 6 and 7 come from your spec. Phases 0, 3, 4, 5 and 8 are **proposed** (your spec numbered only 1, 2, 6 and 7) and should be confirmed.

| Phase | Tasks | Range | Done |
|---|---|---|---|
| Phase 0: Setup | 16 | TASK-001 to TASK-016 | 10 |
| Phase 1: Shell, backend link and command palette | 17 | TASK-017 to TASK-033 | 0 |
| Phase 2: Action pipeline, audit log, activity history and dry run | 18 | TASK-034 to TASK-051 | 0 |
| Phase 3: Windows admin tools (15) | 47 | TASK-052 to TASK-098 | 0 |
| Phase 4: Utility toolkit (86 tools) | 34 | TASK-099 to TASK-132 | 0 |
| Phase 5: Monitoring and security | 20 | TASK-133 to TASK-152 | 0 |
| Phase 6: Automation | 13 | TASK-153 to TASK-165 | 0 |
| Phase 7: Remote management | 19 | TASK-166 to TASK-184 | 0 |
| Phase 8: Packaging and release | 11 | TASK-185 to TASK-195 | 0 |
| **Total** | **195** | | **10** |

**Next task:** TASK-011

---

## Phase 0: Setup

_Proposed. Foundation before any feature work._

### Repository and tooling

- [x] **TASK-001** Create the monorepo skeleton from ARCHITECTURE.md (`apps/desktop`, `backend`, `packages/contract`, `docs`, `build`); move PRD, ARCHITECTURE and DESIGN into `docs/`, keep RULES at the root
  - Note: PRD, ARCHITECTURE, DESIGN and RULES were already under `docs/`. They were left there so the existing documentation layout stays consistent; the skeleton follows `ARCHITECTURE.md`.
- [x] **TASK-002** Configure Git: `.gitignore`, `.gitattributes`, branch protection notes, Conventional Commits check, PR template
- [x] **TASK-003** Set up workspaces: pnpm for the UI packages, uv for Python
- [x] **TASK-004** Record the licences of both source repos and decide what can be reused or must be rebuilt (IT Tools is, as far as I know, GPL-3.0; confirm both) in `docs/upstream-notes.md`
- [x] **TASK-005** Inventory both source repos: list each tool, current behaviour and known problems in `docs/upstream-notes.md`

### Frontend setup

- [x] **TASK-006** Initialize Electron + React + TypeScript + Vite and show an empty window
- [x] **TASK-007** Configure TypeScript in strict mode with path aliases
- [x] **TASK-008** Configure Electron security defaults: `contextIsolation` on, `nodeIntegration` off, `sandbox` on, strict CSP, local content only
- [x] **TASK-009** Configure Tailwind with the DESIGN.md tokens (`theme.css` light and dark, Tailwind mapping)
- [x] **TASK-010** Bundle IBM Plex Sans and IBM Plex Mono locally (no network loading)
- [ ] **TASK-011** Configure ESLint, Prettier and Vitest

### Backend setup

- [ ] **TASK-012** Initialize the Python project: `pyproject.toml`, ruff, mypy strict, pytest
- [ ] **TASK-013** Create a minimal FastAPI app with a `/health` endpoint and a Pydantic response model, with a test

### Quality and safety

- [ ] **TASK-014** Create the CI pipeline on a Windows runner: lint, type check and test for UI and backend
- [ ] **TASK-015** Document the Windows test VM (snapshot, revert procedure) used for all destructive tests
- [ ] **TASK-016** Phase 0 review: fresh clone builds, runs, and passes lint, type check and tests


---

## Phase 1: Shell, backend link and command palette

_From the spec: search and command palette. Shell and link work added so it can run._

### Backend link

- [ ] **TASK-017** Electron main starts and stops the Python backend (random loopback port, per-launch token, restart on crash)
- [ ] **TASK-018** Backend middleware: loopback-only and bearer token required on every request and WebSocket, with tests
- [ ] **TASK-019** Generate the OpenAPI schema and the TypeScript client into `packages/contract`
- [ ] **TASK-020** Create the typed preload IPC bridge with a minimal allow-list
- [ ] **TASK-021** Show a banner "OpsForge can't reach its background service" with a Restart service button

### App shell

- [ ] **TASK-022** Detect elevation in the backend and show the Administrator indicator in the title bar, or the "Not elevated" badge and banner
- [ ] **TASK-023** Build the app shell: title bar, left navigation (collapses below 1100px), content area, status bar, minimum window 900 × 600
- [ ] **TASK-024** Add the theme switcher (System, Light, Dark) with in-memory state for now
- [ ] **TASK-025** Respect `forced-colors` and `prefers-reduced-motion` in the base styles

### Base components (DESIGN.md)

- [ ] **TASK-026** Components: Button (all variants and states), Input, Badge, Section/Panel
- [ ] **TASK-027** Components: Dialog, Toast, Banner
- [ ] **TASK-028** Components: Table, Skeleton, EmptyState, ErrorState
- [ ] **TASK-029** Add component tests for states and keyboard behaviour

### Command palette

- [ ] **TASK-030** Create the tool registry (id, name, category, keywords, change marker) and routing
- [ ] **TASK-031** Build the command palette (Ctrl+K): fuzzy search, grouped results, keyboard only
- [ ] **TASK-032** Add global shortcuts (Ctrl+K, Ctrl+F, Esc, F5) and the visible focus ring
- [ ] **TASK-033** Phase 1 review: shell works in both themes, keyboard-only walkthrough, docs updated


---

## Phase 2: Action pipeline, audit log, activity history and dry run

_From the spec: activity history and dry run. This phase is the safety core; no admin tool is built before it is done._

### Storage and command safety

- [ ] **TASK-034** Set up SQLite storage and the Alembic baseline migration
- [ ] **TASK-035** Build `core/runner`: argument lists only, timeout, cancel, process-tree kill
- [ ] **TASK-036** Build the redaction filter and apply it to the runner and the logger, with tests
- [ ] **TASK-037** Build the protected-path list and a junction/symlink-safe path resolver, with tests

### Action pipeline

- [ ] **TASK-038** Define the `Action` protocol, `Plan` and `Result` models and the risk levels
- [ ] **TASK-039** Build the pipeline runner: validate, plan, confirmation gate, apply, audit, undo data
- [ ] **TASK-040** Make the backend refuse to apply without a confirmed plan, with tests
- [ ] **TASK-041** Build the cancellable long-operation framework with progress streamed over WebSocket
- [ ] **TASK-042** Add a harmless sample Action (writes and removes a marker file) used only to test the pipeline

### Audit log

- [ ] **TASK-043** Create the append-only audit table with the hash chain and a verify function, with tests
- [ ] **TASK-044** Write audit entries before and after every apply, with redacted parameters
- [ ] **TASK-045** Activity API: list, filter and export (CSV and JSON)

### UI for safe changes

- [ ] **TASK-046** Components: ActionBar with risk edge, ConfirmDialog with typed confirmation for high risk
- [ ] **TASK-047** Component: DryRunPreview ("Nothing has been changed yet", current → new table, result panel, Undo)
- [ ] **TASK-048** Build the Activity history screen: filter, details, export, empty and error states
- [ ] **TASK-049** Settings API and storage; persist the theme choice
- [ ] **TASK-050** End-to-end test: preview, confirm, apply, audit, undo with the sample Action
- [ ] **TASK-051** Phase 2 review: pipeline cannot be bypassed, audit verifies, docs updated


---

## Phase 3: Windows admin tools (15)

_Proposed. All 15 tools with the PRD fixes. Read-only tools first. Test only on the Windows test VM._

### System Info (read-only)

- [ ] **TASK-052** Backend: collect OS, hardware, network, users, storage and uptime, with faster group lookup, plus tests
- [ ] **TASK-053** UI: results with copy and save, all states, registered in the tool registry

### Processes

- [ ] **TASK-054** Backend: list and search processes with CPU % and a process tree, plus tests
- [ ] **TASK-055** Action: end process (protected processes, confirmation) plus tests
- [ ] **TASK-056** UI: search, tree view and the end-process flow

### Services

- [ ] **TASK-057** Backend: list services with dependencies and dependents, plus tests
- [ ] **TASK-058** Actions: start, stop, restart and change startup type, with a dependency-aware plan, plus tests
- [ ] **TASK-059** UI: dependencies shown, action bar and dry-run preview

### Installed Apps

- [ ] **TASK-060** Backend: list from the correct 32-bit and 64-bit registry keys, search and CSV export, plus tests
- [ ] **TASK-061** Action: uninstall that waits for the uninstaller to exit, plus tests
- [ ] **TASK-062** Backend: leftover scan that runs only after the uninstaller exits, plus tests
- [ ] **TASK-063** Action: leftover removal (protected list, junction-safe), plus tests
- [ ] **TASK-064** UI: list, search, export, uninstall and leftover flow

### License Info

- [ ] **TASK-065** Backend: Windows and Office activation status and keys, with the key hidden until revealed, plus tests
- [ ] **TASK-066** UI: reveal toggle (auto-hide), copy and open settings

### Disk & Cleanup

- [ ] **TASK-067** Backend: drive list and an Action that launches Windows Disk Cleanup, plus tests
- [ ] **TASK-068** UI: drive list and cleanup launch

### Restore Point

- [ ] **TASK-069** Backend: list restore points and an Action to create one, detecting the 24-hour limit, plus tests
- [ ] **TASK-070** UI: list, create flow and a clear explanation of the 24-hour limit

### Log Collector

- [ ] **TASK-071** Backend: query Application, System, Security and Setup logs by level and time, including level 0 Security events, plus tests
- [ ] **TASK-072** Backend: export to TXT, CSV and EVTX with safe path handling, plus tests
- [ ] **TASK-073** UI: filters, preview, export and progress

### Network

- [ ] **TASK-074** Backend: adapter list loaded on open and a live ping stream, plus tests
- [ ] **TASK-075** Actions: flush DNS, release (with confirmation), renew, and DHCP or static IP with undo, plus tests
- [ ] **TASK-076** UI: adapters, live ping, and the action flows

### IP Scanner

- [ ] **TASK-077** Backend: subnet sweep with true round-trip time and no false live hosts, plus tests
- [ ] **TASK-078** Backend: free addresses and port scan with progress and cancel, plus tests
- [ ] **TASK-079** UI: results, progress, cancel and copy report

### Console

- [ ] **TASK-080** Backend: PowerShell and CMD sessions with live output, stop and history, with secrets kept out of the log, plus tests
- [ ] **TASK-081** UI: console, history and open a real console

### Users & Groups

- [ ] **TASK-082** Backend: list users, groups and membership, plus tests
- [ ] **TASK-083** Actions: add, delete, enable, disable and change group membership (protect the current user and the last administrator), plus tests
- [ ] **TASK-084** Action: reset password through a direct API, never on a command line, plus tests
- [ ] **TASK-085** UI: user and group management with all confirmations

### Space Analyzer

- [ ] **TASK-086** Backend: scan with progress and cancel, folder tree and biggest files, plus tests
- [ ] **TASK-087** Action: delete with a longer protected list and junction-safe handling, plus tests
- [ ] **TASK-088** UI: tree, biggest files, progress, cancel and delete flow

### Windows Speedup

- [ ] **TASK-089** Actions: clear temp, Recent, Prefetch and Recycle Bin, plus tests
- [ ] **TASK-090** Actions: clear browser cache, keeping site data and cookies unless chosen, plus tests
- [ ] **TASK-091** Actions: clean and restart browsers, with confirmation before closing them, plus tests
- [ ] **TASK-092** Action: reboot with cancel, plus tests
- [ ] **TASK-093** UI: selectable clean-up items with dry-run preview

### USB Guard

- [ ] **TASK-094** Backend: read and report USB storage policy state, plus tests
- [ ] **TASK-095** Actions: block and allow USB storage by policy, with confirmation before blocking and undo, plus tests
- [ ] **TASK-096** UI: policy, report and confirmation flow

### Phase 3 review

- [ ] **TASK-097** Verify every fix in the PRD table has a passing test; run all tools on the test VM
- [ ] **TASK-098** Phase 3 review: accessibility, both themes, audit entries for every change, docs updated


---

## Phase 4: Utility toolkit (86 tools)

_Proposed. Offline, pure functions, no backend calls, no audit entries._

### Foundations

- [ ] **TASK-099** Create the utility tool page template (input and output layout, Copy button, offline marker)
- [ ] **TASK-100** Build the sandboxed preview frame (no scripts, strict CSP, sanitized input) with tests proving scripts cannot run
- [ ] **TASK-101** Build the SecretInput component (masked, Reveal, auto-hide, cleared on leaving the tool) and the "Typed values are not saved" note

### Crypto (11)

- [ ] **TASK-102** Implement Token generator, Hash text, UUID generator, ULID generator, with unit tests using known test vectors; register each in the tool registry
- [ ] **TASK-103** Implement Bcrypt, HMAC generator, Password strength analyser, with unit tests using known test vectors; register each in the tool registry
- [ ] **TASK-104** Implement Encrypt and decrypt text, BIP39 passphrase generator, RSA key pair generator, with unit tests using known test vectors; register each in the tool registry
- [ ] **TASK-105** Implement PDF signature checker, with unit tests using known test vectors; register each in the tool registry

### Converter (20)

- [ ] **TASK-106** Implement Date-time converter, Integer base converter, Roman numeral converter, with unit tests using known test vectors; register each in the tool registry
- [ ] **TASK-107** Implement Base64 string encoder and decoder, Base64 file converter, Color converter, with unit tests using known test vectors; register each in the tool registry
- [ ] **TASK-108** Implement Case converter, NATO alphabet converter, Text to ASCII binary, Text to Unicode, with unit tests using known test vectors; register each in the tool registry
- [ ] **TASK-109** Implement YAML to JSON, YAML to TOML, JSON to YAML, JSON to TOML, with unit tests using known test vectors; register each in the tool registry
- [ ] **TASK-110** Implement TOML to JSON, TOML to YAML, XML to JSON, JSON to XML, with unit tests using known test vectors; register each in the tool registry
- [ ] **TASK-111** Implement List converter, Markdown to HTML (output previewed in the sandboxed frame), with unit tests using known test vectors; register each in the tool registry

### Web (16)

- [ ] **TASK-112** Implement URL encoder, HTML entities, URL parser, Basic auth generator, with unit tests using known test vectors; register each in the tool registry
- [ ] **TASK-113** Implement Meta tag generator, OTP code generator, MIME types, JWT parser, with unit tests using known test vectors; register each in the tool registry
- [ ] **TASK-114** Implement Keycode info, Slugify string, User-agent parser, HTTP status codes, with unit tests using known test vectors; register each in the tool registry
- [ ] **TASK-115** Implement Device information, JSON diff, Outlook Safelink decoder, HTML WYSIWYG editor (previewed in the sandboxed frame), with unit tests using known test vectors; register each in the tool registry

### Images and Videos (4)

- [ ] **TASK-116** Implement QR code generator, WiFi QR code generator, with unit tests using known test vectors; register each in the tool registry
- [ ] **TASK-117** Implement SVG placeholder generator (previewed in the sandboxed frame), Camera recorder (camera permission only for this tool), with unit tests using known test vectors; register each in the tool registry

### Development (14)

- [ ] **TASK-118** Implement Git cheatsheet, Random port generator, Crontab generator, with unit tests using known test vectors; register each in the tool registry
- [ ] **TASK-119** Implement JSON prettify and format, JSON minify, JSON to CSV, with unit tests using known test vectors; register each in the tool registry
- [ ] **TASK-120** Implement SQL prettify and format, Chmod calculator, Docker run to Docker Compose, with unit tests using known test vectors; register each in the tool registry
- [ ] **TASK-121** Implement XML formatter, YAML prettify and format, Email normalizer, with unit tests using known test vectors; register each in the tool registry
- [ ] **TASK-122** Implement Regex tester (guard against catastrophic backtracking), Regex cheatsheet, with unit tests using known test vectors; register each in the tool registry

### Network (6)

- [ ] **TASK-123** Implement IPv4 subnet calculator, IPv4 address converter, IPv4 range expander, with unit tests using known test vectors; register each in the tool registry
- [ ] **TASK-124** Implement MAC address lookup (bundled offline vendor database), MAC address generator, IPv6 ULA generator, with unit tests using known test vectors; register each in the tool registry

### Math, Measurement, Text and Data (15)

- [ ] **TASK-125** Implement Math evaluator, ETA calculator, Percentage calculator, with unit tests using known test vectors; register each in the tool registry
- [ ] **TASK-126** Implement Chronometer, Temperature converter, Benchmark builder, with unit tests using known test vectors; register each in the tool registry
- [ ] **TASK-127** Implement Lorem ipsum generator, Text statistics, Emoji picker, String obfuscator, with unit tests using known test vectors; register each in the tool registry
- [ ] **TASK-128** Implement Text diff, Numeronym generator, ASCII art text generator, with unit tests using known test vectors; register each in the tool registry
- [ ] **TASK-129** Implement Phone parser and formatter, IBAN validator and parser, with unit tests using known test vectors; register each in the tool registry

### Phase 4 review

- [ ] **TASK-130** Verify all 86 tools are registered and appear in the command palette, with a test that counts them per category
- [ ] **TASK-131** Verify every tool works with the network disabled, and that no tool writes to the audit log or changes the PC
- [ ] **TASK-132** Phase 4 review: accessibility, both themes, secrets never stored, docs updated


---

## Phase 5: Monitoring and security

_Proposed. Live dashboard, health score, alerts, history, audit, startup manager, guided fixes._

### Monitoring

- [ ] **TASK-133** Collector loop for CPU, memory, disk and network, plus tests
- [ ] **TASK-134** Temperature collection where available, with a graceful "not available" state
- [ ] **TASK-135** Stream live metrics over WebSocket
- [ ] **TASK-136** Store history in SQLite with rollups (raw, minute, hour) and retention limits, plus tests
- [ ] **TASK-137** Build the live dashboard UI with sparklines and threshold lines
- [ ] **TASK-138** Build the trends and history charts
- [ ] **TASK-139** Health score function with reasons, plus tests
- [ ] **TASK-140** Health score UI: score, ordered reasons, link to each fix
- [ ] **TASK-141** Alert rules (low disk, high load, stopped service) and Windows notifications from Electron main, with settings

### Security audit

- [ ] **TASK-142** Create the read-only `Check` framework and the findings model
- [ ] **TASK-143** Checks: firewall and Defender status
- [ ] **TASK-144** Checks: Windows updates and BitLocker
- [ ] **TASK-145** Checks: local administrators and open ports
- [ ] **TASK-146** Build the security audit UI with findings, severity and links to fixes

### Startup manager

- [ ] **TASK-147** Backend: list startup apps and scheduled tasks
- [ ] **TASK-148** Actions: disable and restore startup items using a restorable backup store, plus tests
- [ ] **TASK-149** UI: startup manager with preview and restore

### Guided fixes

- [ ] **TASK-150** Build the guided fix framework (preview, apply, undo) on the Action pipeline
- [ ] **TASK-151** Implement fixes for the Phase 5 findings, each with undo and a test
- [ ] **TASK-152** Phase 5 review: alerts fire correctly, findings and fixes verified on the test VM, docs updated


---

## Phase 6: Automation

_From the spec: profiles, scheduler, reports._

### Profiles

- [ ] **TASK-153** Profile data model and SQLite storage (ordered Action ids and parameters)
- [ ] **TASK-154** Run a profile through the Action pipeline with dry run and a per-step result
- [ ] **TASK-155** Build the profile editor UI
- [ ] **TASK-156** Create the weekly clean-up sample profile

### Scheduler

- [ ] **TASK-157** Create the headless runner CLI (`opsforge-runner run-profile <id>`) sharing the backend code
- [ ] **TASK-158** Task Scheduler integration: create, update and delete scheduled tasks, plus tests
- [ ] **TASK-159** Audit scheduled runs with the schedule as the actor, and record run history
- [ ] **TASK-160** Build the schedule UI and run history

### Reports

- [ ] **TASK-161** Report data builders: health, inventory and audit
- [ ] **TASK-162** HTML report templates following DESIGN.md
- [ ] **TASK-163** PDF export from the HTML templates
- [ ] **TASK-164** Build the reports UI (generate, preview, save)
- [ ] **TASK-165** Phase 6 review: scheduled run works with the UI closed, reports are correct, docs updated


---

## Phase 7: Remote management

_From the spec: agent and browser dashboard. PostgreSQL arrives here._

### Server

- [ ] **TASK-166** Server skeleton: FastAPI, PostgreSQL and Alembic migrations
- [ ] **TASK-167** Device enrolment with one-time tokens and per-device credentials (mutual TLS)
- [ ] **TASK-168** Command model: signed commands, allow-listed Action ids, command queue
- [ ] **TASK-169** Central store for device status, alerts and aggregated audit

### Agent

- [ ] **TASK-170** Windows service skeleton using the shared backend package
- [ ] **TASK-171** Outbound-only connection with heartbeat and status reporting
- [ ] **TASK-172** Verify command signatures and run only allow-listed Actions through the Action pipeline with the local audit log
- [ ] **TASK-173** Report command results and alerts to the server
- [ ] **TASK-174** Agent installer with enrolment token and silent install option

### Dashboard

- [ ] **TASK-175** Dashboard web app skeleton in `apps/dashboard` using the DESIGN.md components
- [ ] **TASK-176** User accounts with roles (viewer, operator, admin) and MFA
- [ ] **TASK-177** Device list with status and filters
- [ ] **TASK-178** Device detail: health, alerts and recent activity
- [ ] **TASK-179** Bulk actions: dry run on every target first, then confirm, then apply, with per-device results
- [ ] **TASK-180** Alerts view and central activity history
- [ ] **TASK-181** Make the dashboard fully responsive from 360px with 44px touch targets

### Release of Phase 7

- [ ] **TASK-182** Containerize the server and dashboard with a TLS reverse proxy
- [ ] **TASK-183** Security review of enrolment, signing and role checks
- [ ] **TASK-184** Phase 7 review: end-to-end test with two VMs, docs updated


---

## Phase 8: Packaging and release

_Proposed. Ship version 1.0._

### Packaging

- [ ] **TASK-185** Freeze the Python backend with PyInstaller and bundle it as an Electron extra resource
- [ ] **TASK-186** Build the NSIS installer and the portable .exe, both with `requireAdministrator`
- [ ] **TASK-187** Code signing for all executables
- [ ] **TASK-188** Signed auto-update for the installer edition
- [ ] **TASK-189** Installer and portable tests on a clean Windows VM

### Hardening and release

- [ ] **TASK-190** Full accessibility audit (keyboard, screen reader, contrast in both themes, 200% scaling)
- [ ] **TASK-191** Performance pass: start-up time, memory and large tables
- [ ] **TASK-192** Dependency and licence audit, including the upstream code decision
- [ ] **TASK-193** Final security review against ARCHITECTURE.md rules
- [ ] **TASK-194** Write the user guide and release notes
- [ ] **TASK-195** Tag version 1.0
