# Test Plan

> Defines what "working" means for OpsForge. This is the testing checklist for every phase.
> Companion to `PRD.md`, `ARCHITECTURE.md`, `DESIGN.md`, `RULES.md`, `TASKS.md`, `DECISIONS.md` and `MEMORY.md`.

## What "Working" Means

OpsForge is working when all of these are true:

1. **It is safe.** No change to the PC happens without preview, confirmation and an audit entry. Secrets never reach a command line, log, file or crash report.
2. **It is correct.** Each tool gives the same answer Windows itself gives, and each known problem from the PRD is fixed and proven by a test.
3. **It is contained.** Utility tools work offline, never change the PC, and untrusted pasted content never runs scripts.
4. **It is usable.** Every screen has all its states, works with the keyboard and a screen reader, is correct in both themes and fits at every supported size.
5. **It is shippable.** The signed installer and portable builds install, run elevated, update and uninstall cleanly on clean Windows machines.

## How to Use This Plan

- Each test has an ID (for example `AP-03`), a level and a checkbox. Mark `[x]` only after the test passes and has been reviewed.
- Tests are written **before or with** the feature (see `RULES.md`). A task in `TASKS.md` is not done until its tests in this plan pass.
- A phase is complete only when every test for that phase passes, no Severity 1 or 2 bug is open, and the cross-cutting checks (UX, RS, SC) pass for the screens it added.
- Record the date and result of each manual (`M`) check.
- Targets marked "to confirm" are proposals; confirm or change them with the project owner.

### Test levels

| Level | Meaning |
|---|---|
| `U` | Unit test (pure logic, no PC changes) |
| `A` | API or contract test against the backend |
| `C` | Component or screen test in the UI (states, keyboard, themes) |
| `E` | End-to-end test on the built app |
| `M` | Manual check (record the result and date) |
| `+V` | Must run on the Windows test VM. It changes or inspects the system. **Never run on a developer machine.** |

### Severity

| Severity | Meaning | Release |
|---|---|---|
| 1 Critical | Data loss, security hole, change without confirmation, secret exposed, PC damaged | Blocks release |
| 2 Major | A tool gives wrong results or a listed fix does not work | Blocks release |
| 3 Minor | Cosmetic, wording, small usability issue with a workaround | Fix when practical |

## Test Environment

- **Windows 10 and Windows 11 test VMs** with a clean snapshot and a documented revert procedure (`docs/test-vm.md`, TASK-015). All `+V` tests run only here.
- **Second VM** on the same network for network scans, remote access checks and Phase 7 (agent and dashboard).
- **Seed script for the VM** creating: extra local users and groups, a junction and a symlink loop in a test folder, a slow fake uninstaller, a 32-bit test app, a test service with dependents, a Security log with level 0 events, a near-full disk, a USB storage test device (or virtual equivalent) and a non-elevated launch shortcut.
- **Canary secrets**: unique strings typed into every secret field and password flow, then searched for in logs, audit data, storage, crash dumps and process command lines.
- **Tools**: pytest and mypy (backend), Vitest and Testing Library (UI), Playwright for Electron (end to end), axe and a contrast checker (accessibility), NVDA (screen reader), a traffic monitor and process-creation auditing (security checks).

## Fix Verification Matrix

Every known problem listed in the PRD maps to a test. A fix is "done" only when its test passes.

| Tool | Required fix | Test |
|---|---|---|
| System Info | Faster group lookup | SI-02 |
| Processes | Add CPU % | PR-01 |
| Processes | Add a process tree | PR-02 |
| Services | Show dependencies | SV-01 |
| Installed Apps | Correct 32-bit keys | IA-01 |
| Installed Apps | Scan only after the uninstaller exits | IA-04 |
| License Info | Hide the key until revealed | LI-02 |
| Restore Point | Explain the 24-hour limit | RP-02 |
| Log Collector | Include level 0 Security events | LC-02 |
| Log Collector | Safe path handling | LC-05 |
| Network | Load adapters on open | NW-01 |
| Network | Confirm release | NW-03 |
| IP Scanner | True round-trip time | IP-01 |
| IP Scanner | No false live hosts | IP-02 |
| Console | Keep secrets out of the log | CN-03 |
| Users & Groups | Passwords never on a command line | UG-03 |
| Space Analyzer | Longer protected list | SA-03 |
| Space Analyzer | Junction-safe delete | SA-04 |
| Windows Speedup | Keep site data unless chosen | WS-02 |
| Windows Speedup | Confirm before closing browsers | WS-03 |
| USB Guard | Confirm before blocking | UB-02 |

Disk & Cleanup needs no fix; its regression tests are `DC-01` and `DC-02`.

## PRD Success Criteria Traceability

| PRD success criterion | Covered by |
|---|---|
| 1. Install or run portable, see Administrator indicator | PK, SH |
| 2. Find any tool in seconds with the command palette | CP |
| 3. Run any Windows tool with confirmation and dry-run preview | AP, DR, SI to UB |
| 4. Every change recorded, then filter and export it | AU |
| 5. Use all 86 utility tools offline with nothing changed or saved | UT, UC, SG |
| 6. Pasted HTML, Markdown or SVG cannot run scripts | SG |
| 7. Live health dashboard, score with reasons, alerts | MO |
| 8. Run a security audit, apply a guided fix, undo it | SE |
| 9. Run a scheduled profile and get a report | AT |
| 10. Manage multiple PCs and run an approved bulk action | RM |

## Summary

| Area | Name | Phase | Tests |
|---|---|---|---|
| SH | App shell, startup and backend link | Phase 1 | 15 |
| CP | Command palette and search | Phase 1 | 9 |
| AP | Action pipeline (safety core) | Phase 2 | 14 |
| AU | Audit log and activity history | Phase 2 | 10 |
| DR | Dry run and confirmation UI | Phase 2 | 8 |
| SI | System Info | Phase 3 | 4 |
| PR | Processes | Phase 3 | 6 |
| SV | Services | Phase 3 | 5 |
| IA | Installed Apps | Phase 3 | 7 |
| LI | License Info | Phase 3 | 4 |
| DC | Disk & Cleanup | Phase 3 | 2 |
| RP | Restore Point | Phase 3 | 4 |
| LC | Log Collector | Phase 3 | 7 |
| NW | Network | Phase 3 | 6 |
| IP | IP Scanner | Phase 3 | 6 |
| CN | Console | Phase 3 | 6 |
| UG | Users & Groups | Phase 3 | 5 |
| SA | Space Analyzer | Phase 3 | 6 |
| WS | Windows Speedup | Phase 3 | 6 |
| UB | USB Guard | Phase 3 | 5 |
| UT | Utility toolkit: all 86 tools | Phase 4 | 11 |
| UC | Utility tools: known vectors by category | Phase 4 | 14 |
| SG | Utility security guardrails | Phase 4 | 6 |
| MO | Monitoring, health score and alerts | Phase 5 | 10 |
| SE | Security audit, startup manager and guided fixes | Phase 5 | 8 |
| AT | Automation: profiles, scheduler and reports | Phase 6 | 9 |
| RM | Remote: agent, server and dashboard | Phase 7 | 15 |
| UX | UX states and accessibility (every screen) | All phases | 10 |
| RS | Responsive and window sizes | All phases | 8 |
| SC | Security tests (cross-cutting) | All phases | 10 |
| PF | Performance and reliability | All phases | 8 |
| PK | Packaging, install and update | Phase 8 | 8 |
| | **Total** | | **252** |

## Open Questions for Testing

1. Which Windows versions are supported (Windows 10, Windows 11, Windows Server)?
2. Where does the portable edition store its data: beside the .exe or in `%ProgramData%`? (`ARCHITECTURE.md` says `%ProgramData%`.)
3. Confirm the performance and timing targets marked "to confirm".
4. When a profile step fails, should the profile continue or stop by default?
5. How long should remote commands wait for an offline device before they expire?
6. Is there a real USB test device available for USB Guard, or should a virtual one be used?

---

## Tests


### SH: App shell, startup and backend link

_Phase 1 · The app opens, talks to its backend safely, and shows who it is running as._

- [ ] **SH-01** `E` App starts, the window opens, the backend starts automatically and `/health` answers within 10 seconds (target to confirm)
- [ ] **SH-02** `E` Closing the app stops the backend; no `python.exe` or backend process is left running
- [ ] **SH-03** `E` Killing the backend shows the banner "OpsForge can't reach its background service"; Restart service recovers without restarting the app
- [ ] **SH-04** `A` A request without the token is rejected (401); a wrong token is rejected; a WebSocket without the token is refused
- [ ] **SH-05** `A` The backend refuses connections from non-loopback addresses and requests with an unexpected `Host` or `Origin` header (blocks DNS rebinding and web pages)
- [ ] **SH-06** `A` Port and token change on every launch; the token is never written to disk or logs
- [ ] **SH-07** `E` When elevated, the title bar shows Administrator; when started without elevation, it shows "Not elevated" and the explanation banner
- [ ] **SH-08** `E` Renderer has no Node access: `require`, `process` and `fs` are undefined; `contextIsolation`, `sandbox` and `nodeIntegration` flags verified at runtime
- [ ] **SH-09** `E` The preload exposes only the documented allow-list; no generic run-command or read-file bridge exists
- [ ] **SH-10** `E` CSP blocks a test remote script, font, image and network request
- [ ] **SH-11** `E` The app starts and all non-network screens work with the network adapter disabled
- [ ] **SH-12** `A` The generated TypeScript client matches the backend OpenAPI schema (CI fails on drift)
- [ ] **SH-13** `C` Navigation collapses to icons below 1100px; minimum window 900 × 600 shows no clipped or overlapping content
- [ ] **SH-14** `M` Windows high-contrast mode keeps borders, focus rings and icons visible
- [ ] **SH-15** `E` Second launch behaves as decided (focuses the first window or refuses); never starts a second backend on the same data

### CP: Command palette and search

_Phase 1 · Any tool or action can be reached from the keyboard._

- [ ] **CP-01** `C` Ctrl+K opens the palette; Esc closes it and focus returns to where it was
- [ ] **CP-02** `C` Typing `usb` finds USB Guard; a small typo still finds it (fuzzy match)
- [ ] **CP-03** `C` Results are grouped (Tools, Actions, Recent) and each shows the correct change marker (read-only, changes this PC, offline utility)
- [ ] **CP-04** `U` The registry contains every tool exactly once: 15 Windows tools and 86 utility tools, with no duplicate ids
- [ ] **CP-05** `C` Arrow keys move through results, Enter opens the tool, no mouse needed
- [ ] **CP-06** `C` No-match query shows an empty state with a helpful message
- [ ] **CP-07** `C` Screen reader announces the result count and the highlighted result
- [ ] **CP-08** `U` Search over all tools returns in under 100 ms (target to confirm)
- [ ] **CP-09** `C` Ctrl+F, F5 and Esc shortcuts behave as documented in `DESIGN.md`

### AP: Action pipeline (safety core)

_Phase 2 · No change to the PC can skip preview, confirmation or audit._

- [ ] **AP-01** `U` `plan()` has no side effects: system state before and after planning is identical
- [ ] **AP-02** `A` Applying without a confirmed plan is refused by the backend, even if the UI is bypassed
- [ ] **AP-03** `A` A confirmation applies only to the exact plan it was shown; changing parameters after confirmation requires a new plan and confirmation
- [ ] **AP-04** `U` Risk level drives the confirmation: low is inline with undo, medium shows a dialog with preview, high also requires typed confirmation
- [ ] **AP-05** `E` Preview, confirm, apply, audit and undo work end to end with the sample Action
- [ ] **AP-06** `U` A failed apply records the failure and never reports success; partial failures list each item with a reason
- [ ] **AP-07** `U` Undo restores the original state; when undo is impossible the plan says so before confirmation
- [ ] **AP-08** `U` Cancelling a long operation stops it quickly and reports what was already done
- [ ] **AP-09** `U` Protected-path list blocks system folders, boot files, the profile of the current user and other listed locations
- [ ] **AP-10** `U+V` Deleting through a junction or symlink never follows it; a link loop does not hang
- [ ] **AP-11** `U` The runner passes arguments as lists, enforces timeouts, kills the whole process tree on cancel; a static check finds no `shell=True` and no built command strings
- [ ] **AP-12** `U` Redaction removes seeded canary secrets (passwords, tokens, keys) from runner output, logs and audit entries
- [ ] **AP-13** `A` Two actions on the same resource are serialized or the second is rejected with a clear message
- [ ] **AP-14** `U` Every registered Action implements `plan()`, declares a risk level and documents whether undo is possible (checked automatically)

### AU: Audit log and activity history

_Phase 2 · Every change is recorded, tamper-evident and readable in the app._

- [ ] **AU-01** `U` An entry is written before apply (intent) and after apply (outcome) for every Action
- [ ] **AU-02** `U` Parameters are redacted in stored entries; canary secrets never appear
- [ ] **AU-03** `U` Verify passes on an untouched log and fails when any row is edited, removed or reordered directly in the database
- [ ] **AU-04** `U` The app code never updates or deletes audit rows (static check plus database permission test)
- [ ] **AU-05** `E` Using any utility tool creates no audit entry
- [ ] **AU-06** `C` Activity screen lists newest first and filters by tool, date range, risk, outcome and actor
- [ ] **AU-07** `A` Export produces CSV and JSON that match the filtered view exactly and contain no secrets
- [ ] **AU-08** `C` Loading, empty and error states are shown; details view shows plan summary and outcome
- [ ] **AU-09** `U` A scheduled run shows the schedule as the actor; a manual run shows the signed-in Windows user
- [ ] **AU-10** `U` 100,000 entries load page by page without freezing; filters stay under 1 second (target to confirm)

### DR: Dry run and confirmation UI

_Phase 2 · People always see what will change before it changes._

- [ ] **DR-01** `E+V` Preview changes nothing: registry, files and services are identical before and after opening the preview
- [ ] **DR-02** `C` Preview shows "Nothing has been changed yet" and a correct current to new table with a risk icon per row
- [ ] **DR-03** `C` The confirm button names the real action (for example "Delete 3 files"), never "OK" or "Yes"
- [ ] **DR-04** `C` Cancelling at the preview leaves no change and no apply entry in the audit log
- [ ] **DR-05** `C` High risk: the destructive button stays disabled until the correct confirmation is typed
- [ ] **DR-06** `C` Result panel separates successes and failures, offers Retry failed and, when available, Undo
- [ ] **DR-07** `C` Dialog focus trap, Esc to close, and focus returns to the trigger
- [ ] **DR-08** `C` Toast text reuses the action's verb (button "Apply fix", toast "Fix applied") and offers Undo where possible

### SI: System Info

_Phase 3 · Read-only tool._

- [ ] **SI-01** `U+V` OS, hardware, network, users, storage and uptime match Windows Settings, `systeminfo` and Task Manager on the test VM
- [ ] **SI-02** `U+V` Group lookup finishes within 3 seconds on a machine with 200 local groups (target to confirm)
- [ ] **SI-03** `C` Copy puts the full text on the clipboard; Save writes a readable file to the chosen path
- [ ] **SI-04** `C` Read-only marker shown, no confirmation asked, no audit entry written; loading and error states handled

### PR: Processes

_Phase 3 · Search, tree and end process._

- [ ] **PR-01** `U+V` CPU % is shown per process, refreshes, and is within a reasonable tolerance of Task Manager
- [ ] **PR-02** `U+V` Process tree shows correct parent and child relationships, including after a parent exits
- [ ] **PR-03** `C` Search filters by name and id; sorting works; large lists stay responsive
- [ ] **PR-04** `U+V` End process asks for confirmation, and the plan lists child processes that will also end
- [ ] **PR-05** `U+V` Critical system processes cannot be ended
- [ ] **PR-06** `U` Ending a process writes before and after audit entries

### SV: Services

_Phase 3 · List, start, stop, restart and change startup type._

- [ ] **SV-01** `U+V` Each service shows its dependencies and dependents, matching `sc qc` and the Services console
- [ ] **SV-02** `U+V` Stopping a service with running dependents lists them in the plan and requires confirmation
- [ ] **SV-03** `U+V` Start, stop, restart and startup-type change work; startup-type change can be undone
- [ ] **SV-04** `U+V` Services on the protected list cannot be stopped or disabled
- [ ] **SV-05** `C` Disabled controls explain why on hover and focus; errors say what happened and how to fix it

### IA: Installed Apps

_Phase 3 · List, export, uninstall and leftover cleanup._

- [ ] **IA-01** `U+V` A 32-bit application installed on 64-bit Windows appears in the list (WOW6432Node), as does a per-user install
- [ ] **IA-02** `U` Search works; CSV export opens correctly and handles commas, quotes and non-English names
- [ ] **IA-03** `U+V` Uninstall waits for the uninstaller to exit before reporting a result
- [ ] **IA-04** `U+V` With a deliberately slow uninstaller, the leftover scan does not start until the uninstaller has exited
- [ ] **IA-05** `U+V` If the uninstaller is cancelled or fails, the exit code is shown and the leftover scan is offered only after exit
- [ ] **IA-06** `U+V` Leftover removal respects the protected list, never follows junctions, and shows a dry-run list before deleting
- [ ] **IA-07** `U` Uninstall and leftover removal are audited

### LI: License Info

_Phase 3 · Windows and Office activation and keys._

- [ ] **LI-01** `U+V` Windows and Office activation status and keys match Windows (`slmgr`) and Office on the test VM; a missing Office install is handled
- [ ] **LI-02** `C` The key is hidden until Reveal is chosen, auto-hides after 30 seconds and when leaving the tool
- [ ] **LI-03** `E` A revealed key never appears in logs, audit entries, crash reports or saved files (canary check)
- [ ] **LI-04** `C` Copy works only on request; Open settings opens Windows activation settings

### DC: Disk & Cleanup

_Phase 3 · Drive list and Windows Disk Cleanup (no fix needed)._

- [ ] **DC-01** `U+V` Drive list shows correct capacity, free space and file system for every drive, including removable drives
- [ ] **DC-02** `E+V` Launching Windows Disk Cleanup opens `cleanmgr` for the chosen drive; cancelling leaves the PC unchanged

### RP: Restore Point

_Phase 3 · List and create restore points._

- [ ] **RP-01** `U+V` List matches System Restore; creating a restore point adds it to the list
- [ ] **RP-02** `U+V` A second restore point within 24 hours shows a clear explanation of the 24-hour limit and what to do, not a silent failure
- [ ] **RP-03** `U+V` With System Protection off, the tool says so and explains how to turn it on
- [ ] **RP-04** `U` Creating a restore point is audited

### LC: Log Collector

_Phase 3 · Application, System, Security and Setup logs._

- [ ] **LC-01** `U+V` Each of the four logs can be queried by level and time range and the counts match Event Viewer
- [ ] **LC-02** `U+V` Level 0 Security events (including audit events with no level) appear in results and exports
- [ ] **LC-03** `U` Time ranges are correct across time zones and daylight-saving changes
- [ ] **LC-04** `U+V` TXT, CSV and EVTX exports are valid; the EVTX opens in Event Viewer
- [ ] **LC-05** `U+V` Export paths with spaces, Unicode (including Bengali), long paths, reserved names (`CON`, `NUL`) and `..` traversal are handled safely or rejected with a clear message
- [ ] **LC-06** `U` Exporting to an unwritable location fails with a clear error and leaves no partial file
- [ ] **LC-07** `U+V` A very large log shows progress, can be cancelled, and does not freeze the UI

### NW: Network

_Phase 3 · DNS, release and renew, live ping, DHCP and static IP._

- [ ] **NW-01** `E+V` Opening the screen loads the adapter list without any extra click
- [ ] **NW-02** `U+V` Flush DNS and renew work; both are audited
- [ ] **NW-03** `C` Release requires confirmation that warns the connection will drop
- [ ] **NW-04** `U+V` Live ping streams results, shows loss and latency, and stops when asked
- [ ] **NW-05** `U+V` Switching between DHCP and static works; invalid IP, mask or gateway values are rejected with clear messages
- [ ] **NW-06** `U+V` Undo restores the previous adapter configuration; an IP address conflict is warned about

### IP: IP Scanner

_Phase 3 · Subnet sweep, free addresses, port scan, copy report._

- [ ] **IP-01** `U+V` Reported round-trip time matches the same host measured with `ping` (it is the true reply time, not the scan duration)
- [ ] **IP-02** `U+V` On a test subnet with known down addresses and a firewall that drops replies, no down host is reported as live
- [ ] **IP-03** `U+V` Free addresses are listed correctly; port scan reports open ports and ignores closed ones
- [ ] **IP-04** `U` Invalid CIDR input is rejected; a very large range such as a /16 shows a warning before starting
- [ ] **IP-05** `U` Cancel stops the scan promptly; progress is shown
- [ ] **IP-06** `C` Copy report produces the documented text format

### CN: Console

_Phase 3 · PowerShell and CMD with live output._

- [ ] **CN-01** `U+V` PowerShell and CMD commands run; output streams live; Unicode and special characters display correctly
- [ ] **CN-02** `U+V` Stop ends the command and its whole process tree
- [ ] **CN-03** `U` Commands containing passwords, tokens or keys are redacted before they are written to history or logs (canary check)
- [ ] **CN-04** `C` History lists previous commands without secrets; Open a real console opens a separate Windows console
- [ ] **CN-05** `C` Very long or fast output does not freeze the UI
- [ ] **CN-06** `C` The console clearly shows it runs as administrator

### UG: Users & Groups

_Phase 3 · Add, delete, enable, disable, reset password, group membership._

- [ ] **UG-01** `U+V` Add, delete, enable and disable users work and are audited
- [ ] **UG-02** `U+V` The current user and the last administrator cannot be deleted or disabled
- [ ] **UG-03** `U+V` During a password reset, the password does not appear in any process command line (checked with process-creation auditing), log, audit entry or crash dump
- [ ] **UG-04** `U+V` Group membership can be added and removed; password-policy errors are shown clearly
- [ ] **UG-05** `C` Delete and reset flows show confirmation with a preview and, for deletion, typed confirmation

### SA: Space Analyzer

_Phase 3 · Folder tree, biggest files, delete._

- [ ] **SA-01** `U+V` Scan shows progress, can be cancelled, and the folder sizes match Windows properties
- [ ] **SA-02** `U` Biggest files list is correct and sorted
- [ ] **SA-03** `U+V` Protected list blocks Windows, Program Files, ProgramData, user profile roots and other listed locations
- [ ] **SA-04** `U+V` Deleting a folder that contains a junction deletes only the link; the link's target is untouched
- [ ] **SA-05** `U+V` A symlink loop does not hang the scan; locked files are reported, not ignored
- [ ] **SA-06** `C` Delete shows a dry-run list first and requires confirmation

### WS: Windows Speedup

_Phase 3 · Clean-up, browsers and reboot._

- [ ] **WS-01** `U+V` Clearing temp, Recent, Prefetch and Recycle Bin works and reports the space freed; locked files are skipped and reported
- [ ] **WS-02** `U+V` Clearing browser cache keeps cookies and site data by default; cookies are cleared only when chosen
- [ ] **WS-03** `C` Closing browsers requires confirmation that names the browsers that will close
- [ ] **WS-04** `U+V` Clean and restart browsers works for each supported browser
- [ ] **WS-05** `U+V` Reboot starts a countdown and Cancel aborts it
- [ ] **WS-06** `C` Each cleanup item is selectable and appears in the dry-run preview

### UB: USB Guard

_Phase 3 · Block, allow and report USB storage._

- [ ] **UB-01** `U+V` Report shows the current USB storage policy and connected devices correctly
- [ ] **UB-02** `C` Blocking asks for confirmation that explains the effect
- [ ] **UB-03** `E+V` After blocking, a new USB storage device cannot be used; keyboards and mice keep working
- [ ] **UB-04** `E+V` Allow restores access; undo returns to the previous policy; the setting survives a reboot
- [ ] **UB-05** `U` Block and allow are audited

### UT: Utility toolkit: all 86 tools

_Phase 4 · Offline, pure, harmless._

- [ ] **UT-01** `U` Exactly 86 tools are registered: Crypto 11, Converter 20, Web 16, Images and Videos 4, Development 14, Network 6, Math 3, Measurement 3, Text 7, Data 2
- [ ] **UT-02** `E` Every tool opens and works with the network disabled
- [ ] **UT-03** `E` No backend request or network request is made while using any tool (traffic monitor)
- [ ] **UT-04** `E+V` Running every tool leaves the file system, registry and services unchanged (before and after comparison)
- [ ] **UT-05** `E` No tool writes an audit entry or asks for confirmation
- [ ] **UT-06** `E` After using secret-bearing tools and restarting, no typed input is found in local storage, IndexedDB, SQLite, logs or crash dumps (canary check)
- [ ] **UT-07** `C` Secret tools (bcrypt, encrypt and decrypt, HMAC, BIP39, RSA, basic auth, JWT, OTP, password strength) mask values, offer Reveal and clear on leaving the tool
- [ ] **UT-08** `C` Every output has a working Copy button that confirms "Copied"
- [ ] **UT-09** `C` Empty or invalid input shows a helpful message and never crashes the tool
- [ ] **UT-10** `C` A 1 MB input does not freeze the interface
- [ ] **UT-11** `U` Output matches the original it-tools.tech behaviour for the same inputs on shared test vectors

### UC: Utility tools: known vectors by category

_Phase 4 · Each tool also has its own unit tests; these are the minimum checks._

- [ ] **UC-01** `U` Crypto: hash text matches published MD5, SHA-1, SHA-256 and SHA-512 vectors; HMAC matches RFC 4231; bcrypt verifies correct and rejects wrong passwords
- [ ] **UC-02** `U` Crypto: UUIDs are valid v4 and unique; ULIDs sort by time; token length and character set follow the options
- [ ] **UC-03** `U` Crypto: encrypt then decrypt returns the original; a wrong key fails clearly; BIP39 phrases pass checksum validation; RSA key pairs are valid PEM and work for sign and verify
- [ ] **UC-04** `U` Converter: date-time conversions match known epoch values across time zones and daylight-saving boundaries
- [ ] **UC-05** `U` Converter: integer base handles negative and very large numbers; Roman numerals work for 1 to 3999 and reject invalid input
- [ ] **UC-06** `U` Converter: Base64 round-trips Unicode text and binary files; colour conversions round-trip between HEX, RGB and HSL
- [ ] **UC-07** `U` Converter: YAML, JSON and TOML conversions round-trip without data loss where possible and report loss where not; XML and JSON conversions follow documented rules; Markdown to HTML output is previewed in the sandbox
- [ ] **UC-08** `U` Web: URL and HTML-entity encoders round-trip; URL parser, user-agent parser and JWT parser handle malformed input without crashing; JWT parser never claims a token is valid
- [ ] **UC-09** `U` Web: OTP codes match RFC 6238 vectors; basic auth header is correct; JSON diff reports added, removed and changed values
- [ ] **UC-10** `C` Images: QR codes scan back to the original text; WiFi QR escapes special characters correctly; the camera recorder asks for permission only on that tool and stops the camera when leaving it
- [ ] **UC-11** `U` Development: JSON prettify and minify reject invalid JSON with a clear message; JSON to CSV handles nested data; SQL, XML and YAML formatters are stable (formatting twice changes nothing)
- [ ] **UC-12** `U` Development: the regex tester stays responsive on a catastrophic pattern such as `(a+)+$` with a long input; chmod, crontab and Docker run to Compose match known examples
- [ ] **UC-13** `U` Network: IPv4 subnet maths is correct for /0, /1, /30, /31 and /32; address conversion round-trips; range expander is correct; MAC lookup works offline; generated MAC and IPv6 ULA formats are valid
- [ ] **UC-14** `U` Math, Measurement, Text and Data: the math evaluator is exact where expected and cannot run arbitrary code; text statistics, diff and obfuscator are correct; phone parser and IBAN validator accept valid and reject invalid examples (including bad IBAN checksums)

### SG: Utility security guardrails

_Phase 4 · OpsForge runs as administrator, so untrusted content must stay contained._

- [ ] **SG-01** `E` Pasted HTML containing `<script>`, `onerror=`, `javascript:` links, `<iframe>`, `<object>`, `<form>` posts, meta refresh and external resources runs no script and makes no network request
- [ ] **SG-02** `E` SVG with embedded script or `foreignObject` content runs nothing
- [ ] **SG-03** `E` From inside the preview frame, `window.parent`, `top`, local storage and the preload API are not reachable; the frame cannot navigate the main window
- [ ] **SG-04** `E` The same tests pass for Markdown to HTML output, the HTML editor and the SVG placeholder tool
- [ ] **SG-05** `U` Both defences are tested separately: the frame sandbox has no `allow-scripts`, and the input sanitizer strips scripts on its own
- [ ] **SG-06** `E` Canary passwords and keys typed into every secret-bearing tool are never found in app data, logs, crash dumps or the clipboard history (except after an explicit Copy)

### MO: Monitoring, health score and alerts

_Phase 5 · Live numbers are trustworthy and alerts fire once, at the right time._

- [ ] **MO-01** `U+V` CPU, memory, disk and network values are within a reasonable tolerance of Task Manager and Performance Monitor under a known load
- [ ] **MO-02** `U` Temperature is shown where available and "Not available on this PC" where not, with no errors
- [ ] **MO-03** `U` History stores samples, rolls up (raw, minute, hour) and deletes data past the retention limit
- [ ] **MO-04** `C` Trend charts show correct ranges; thresholds are drawn; series differ by more than colour
- [ ] **MO-05** `U` Health score is deterministic for the same inputs and every reason listed matches a real measurement
- [ ] **MO-06** `C` Each reason links to the relevant fix or tool
- [ ] **MO-07** `E+V` Filling the VM disk past the threshold raises a Windows notification for low disk
- [ ] **MO-08** `E+V` Sustained high CPU raises a high-load alert; stopping a monitored service raises a stopped-service alert
- [ ] **MO-09** `U` An ongoing condition raises one alert, not one per sample, and clears when resolved
- [ ] **MO-10** `M` The collector uses little CPU and memory while idle (targets to confirm)

### SE: Security audit, startup manager and guided fixes

_Phase 5 · Findings are real, fixes are previewed and reversible._

- [ ] **SE-01** `E+V` Each check reports the right result in both states on the VM: firewall on and off, Defender on and off, updates pending and none, BitLocker on and off, extra local administrator present and absent, a listening port open and closed
- [ ] **SE-02** `U` Checks are read-only: system state is unchanged after an audit
- [ ] **SE-03** `U+V` Startup manager lists registry Run keys, startup folders and scheduled tasks
- [ ] **SE-04** `U+V` Disabling an item stores a backup; restore returns the exact original, including after a reboot
- [ ] **SE-05** `U+V` Critical system tasks cannot be disabled
- [ ] **SE-06** `E+V` Each guided fix shows a preview, applies, and can be undone; the finding disappears after apply and returns after undo
- [ ] **SE-07** `U+V` A fix changes only what its preview says (before and after state comparison)
- [ ] **SE-08** `U` Applying and undoing fixes are audited

### AT: Automation: profiles, scheduler and reports

_Phase 6 · Routine work runs safely without the UI._

- [ ] **AT-01** `C` Profiles can be created, edited, duplicated and deleted; invalid steps are rejected
- [ ] **AT-02** `U` Running a profile uses the Action pipeline: a dry run lists every step; steps run in order; protected-list and confirmation rules still apply
- [ ] **AT-03** `U` A failing step behaves as the profile says (continue or stop); results show each step (behaviour to be decided)
- [ ] **AT-04** `E+V` Creating a schedule creates a visible Windows Task Scheduler task running elevated; editing updates it; deleting removes it
- [ ] **AT-05** `E+V` A schedule runs with the UI closed, produces audit entries with the schedule as actor, and records run history
- [ ] **AT-06** `E+V` A missed run behaves as documented after a reboot or sleep
- [ ] **AT-07** `U` Health, inventory and audit reports are generated as HTML and PDF; figures match the source data
- [ ] **AT-08** `C` The PDF opens and is readable; report layout follows `DESIGN.md` in print
- [ ] **AT-09** `U` Reports never include secrets such as license keys or passwords

### RM: Remote: agent, server and dashboard

_Phase 7 · Many PCs, one dashboard, no extra attack surface._

- [ ] **RM-01** `A` Enrolment tokens work once; reused or expired tokens are rejected
- [ ] **RM-02** `A` A client without a valid device certificate is rejected by the server
- [ ] **RM-03** `E+V` The agent opens no listening ports (checked with `netstat`) and only makes outbound connections
- [ ] **RM-04** `A` Unsigned, tampered, expired and replayed commands are rejected by the agent
- [ ] **RM-05** `A` An Action that is not on the agent's allow-list is rejected even when correctly signed
- [ ] **RM-06** `E+V` An allowed command runs through the pipeline, writes a local audit entry and reports its result to the server
- [ ] **RM-07** `E+V` Bulk action runs a dry run on every device first; confirmation follows; per-device results show successes and failures; one device failing does not stop others
- [ ] **RM-08** `E+V` Offline devices show as offline; queued commands behave as decided and expire (behaviour to be decided)
- [ ] **RM-09** `A` Roles are enforced on the server: viewers cannot run actions, operators cannot manage users, only admins can manage users and devices
- [ ] **RM-10** `A` MFA is required for dashboard sign-in; sessions expire; failed sign-ins are rate limited
- [ ] **RM-11** `A` The central audit log records who sent which command to which devices
- [ ] **RM-12** `E+V` The agent service starts after reboot and restarts after a crash; uninstalling removes it cleanly
- [ ] **RM-13** `U` Device credentials and secrets are not stored in plain text on the server (database inspection)
- [ ] **RM-14** `A` Dashboard resists injection and cross-site scripting in device names, hostnames and command output
- [ ] **RM-15** `C` Dashboard layouts pass the responsive checks (see RS) including touch targets of at least 44px

### UX: UX states and accessibility (every screen)

_All phases · Run this checklist for every new screen before it is marked done._

- [ ] **UX-01** `C` Loading, empty, error, success, partial failure, permission denied and disabled-with-reason states all exist and use the DESIGN.md wording rules
- [ ] **UX-02** `C` The screen is correct in both light and dark themes
- [ ] **UX-03** `C` All flows work with the keyboard only; tab order is logical; focus is always visible
- [ ] **UX-04** `C` Every form field has a visible label; errors are linked to fields and announced
- [ ] **UX-05** `C` Progress, alerts and toasts are announced through live regions
- [ ] **UX-06** `C` Text and UI contrast meet WCAG 2.2 AA (4.5:1 text, 3:1 components and focus) for every token pair in both themes
- [ ] **UX-07** `C` No status relies on colour alone; icons and text accompany every status and risk colour
- [ ] **UX-08** `C` Reduced motion and forced colours are respected
- [ ] **UX-09** `M` Screen reader pass (NVDA) of the key flows: palette, dry-run preview, tables, confirmation dialogs, console
- [ ] **UX-10** `M` Windows display scaling at 100%, 125%, 150% and 200% and 200% text zoom show no clipping or overlap

### RS: Responsive and window sizes

_All phases · Defines what "fits" means at each size._

- [ ] **RS-01** `C` Desktop app, 900 × 600 (minimum): navigation is icons only, two-column layouts stack, no horizontal scrolling of the page, dialogs fit
- [ ] **RS-02** `C` Desktop app, 1100 × 700: full navigation visible, tables show all key columns
- [ ] **RS-03** `C` Desktop app, 1440 × 900: content uses the width well, forms stay at readable line length (under 80 characters of prose)
- [ ] **RS-04** `C` Desktop app, 1920 × 1080: no stretched or oversized content
- [ ] **RS-05** `C` Dashboard at 375px: navigation is a drawer, tables become stacked rows, touch targets at least 44px, no horizontal page scroll
- [ ] **RS-06** `C` Dashboard at 768px: two-pane layouts adapt; actions remain reachable
- [ ] **RS-07** `C` Dashboard at 1440px: full layout, no wasted space
- [ ] **RS-08** `C` At every size the action bar, dialogs, command palette and toasts stay fully visible and usable

### SC: Security tests (cross-cutting)

_All phases · Checks for an app that runs as administrator._

- [ ] **SC-01** `U` Static analysis finds no `shell=True`, no string-built commands, no `eval` or `new Function`, no `dangerouslySetInnerHTML` outside approved places, no hard-coded secrets
- [ ] **SC-02** `A` Fuzzing every API endpoint with malformed, oversized and hostile input never crashes the backend or bypasses validation
- [ ] **SC-03** `A+V` Every path input rejects traversal, unexpected UNC paths and reserved names
- [ ] **SC-04** `A+V` Names containing quotes, semicolons, ampersands and pipes (user names, file names, service names) cannot inject commands
- [ ] **SC-05** `U` Regular-expression inputs cannot cause catastrophic backtracking
- [ ] **SC-06** `E` Another machine on the network cannot reach the backend port
- [ ] **SC-07** `U` Dependency and licence scans show no known critical vulnerabilities and no licence conflicts
- [ ] **SC-08** `E` Every executable and installer has a valid code signature (`signtool verify`)
- [ ] **SC-09** `E` Crash reports, logs and temporary files contain no canary secrets
- [ ] **SC-10** `M` Independent security review before release covers the Electron configuration, the backend link, the Action pipeline, the audit log and (Phase 7) enrolment and signing

### PF: Performance and reliability

_All phases · Targets are proposals and need confirming._

- [ ] **PF-01** `M` Time to a usable window is under 5 seconds on the reference VM (target to confirm)
- [ ] **PF-02** `M` Idle memory and CPU use stay within agreed limits with monitoring running
- [ ] **PF-03** `C` Tables of 100,000 rows scroll smoothly (virtualised)
- [ ] **PF-04** `U` The UI never freezes during long operations; every long operation can be cancelled and shows progress
- [ ] **PF-05** `M` A 24-hour soak test with monitoring shows no memory growth
- [ ] **PF-06** `U+V` Power loss or a forced kill during an SQLite write never corrupts the database
- [ ] **PF-07** `U` A full disk produces a clear error and no data loss
- [ ] **PF-08** `E` The backend recovers after a crash without losing the audit log

### PK: Packaging, install and update

_Phase 8 · What a user actually receives._

- [ ] **PK-01** `E+V` The installer edition installs, asks for elevation, creates shortcuts, starts, and uninstalls cleanly (asking what to do with data)
- [ ] **PK-02** `E+V` The portable .exe runs from any folder or USB drive, asks for elevation and stores data where decided (decision needed)
- [ ] **PK-03** `E+V` Both editions work on clean Windows 10 and Windows 11 machines (supported versions to be confirmed)
- [ ] **PK-04** `E+V` Upgrading keeps settings, audit log, profiles and schedules; database migrations run once; downgrade is blocked with a clear message
- [ ] **PK-05** `E` Auto-update verifies signatures and refuses a tampered update (installer edition)
- [ ] **PK-06** `E+V` The agent installer registers the service and enrols with a token; silent install works
- [ ] **PK-07** `E+V` Antivirus and SmartScreen checks are run on signed builds and any false positives are recorded
- [ ] **PK-08** `E+V` Installation and first launch work without internet access
