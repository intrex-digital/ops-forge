# Product Requirements Document

## Product

**OpsForge** — a Windows desktop toolkit (.exe) for IT administrators that combines system administration, security checks, monitoring, automation, remote management and a large offline utility library in one app.

Built by merging and rebuilding two open-source projects:

- Windows Power Tool — https://github.com/agentTequila/windows-power-tool
- IT Tools — https://github.com/CorentinTh/it-tools (https://it-tools.tech)

## Problem

IT admins and small IT teams juggle many separate tools to look after Windows PCs:

- Admin tasks (USB control, cleanup, services, users, logs, restore points) are scattered across Windows consoles, scripts and one-off utilities.
- Everyday developer and admin utilities (hashing, encoding, subnet math, JWT, regex and so on) live on web sites that need internet access and can leak pasted secrets.
- The existing Windows Power Tool has known flaws: risky actions without confirmation, secrets in logs, passwords on command lines, false-positive scan results, and unsafe deletes.
- There is no built-in way to see machine health at a glance, audit security posture, automate routine maintenance, or manage many PCs from one place.

## Why Now

- Both source projects already prove the demand, but neither is a complete, safe, elevated admin product.
- OpsForge runs as administrator, so every mistake is costly. Safety (confirmations, dry run, undo, audit) has to be a core feature, not an afterthought.
- Managed IT services need repeatable, auditable maintenance across many machines.

## Target Users

1. **IT administrators and sysadmins** managing Windows PCs and small networks.
2. **Managed IT service providers** maintaining client machines.
3. **Network and infrastructure engineers** who also need quick offline utilities.
4. **Developers and power users** who want the IT Tools utilities without sending data online.

## Goal

Deliver one trustworthy Windows app where an admin can **inspect, fix, monitor, automate and remotely manage** PCs, with every change previewed, confirmed and recorded, plus a full offline utility library for everyday technical work.

## Product Principles

- **Safe by default:** confirm destructive actions, preview changes (dry run), and offer undo where possible.
- **Accountable:** every change to the PC is recorded in the audit log.
- **Offline-first:** utility tools work with no internet and never change the PC.
- **Secrets stay secret:** passwords and keys typed into tools are never saved, logged, or passed on a command line.
- **Contained:** pasted HTML, Markdown and SVG preview in a locked-down frame where scripts cannot run.

## Core Features

### 1. Windows administration tools (from Windows Power Tool — all 15 kept, known issues fixed)

| Tool | What it does | Required fix |
|---|---|---|
| USB Guard | Block, allow and report USB storage by policy | Confirm before blocking |
| Windows Speedup | Clear temp, Recent, Prefetch, browser cache and cookies, Recycle Bin; clean and restart browsers; reboot with cancel | Keep site data unless chosen; confirm before closing browsers |
| Log Collector | Application, System, Security and Setup logs by level and time, exported to TXT, CSV or EVTX | Include level 0 Security events; safe path handling |
| System Info | OS, hardware, network, users, storage, uptime; copy or save | Faster group lookup |
| Network | Flush DNS, release and renew, live ping, DHCP or static IP | Confirm release; load adapters on open |
| IP Scanner | Subnet sweep, free addresses, port scan, copy report | True round-trip time; no false live hosts |
| Console | PowerShell and CMD with live output, stop, history, open a real console | Keep secrets out of the log |
| Installed Apps | List, search, CSV export, uninstall, leftover scan and removal | Scan only after the uninstaller exits; correct 32-bit keys |
| Users & Groups | Add, delete, enable, disable, reset password, group membership | Passwords never on a command line |
| Processes | Search and end processes | Add CPU % and a process tree |
| Services | Start, stop, restart, change startup type | Show dependencies |
| Disk & Cleanup | Drive list and Windows Disk Cleanup | None needed |
| Space Analyzer | Folder tree, biggest files, progress, cancel, delete | Longer protected list; junction-safe delete |
| Restore Point | List and create restore points | Explain the 24-hour limit |
| License Info | Windows and Office activation and keys; copy; open settings | Hide the key until revealed |

### 2. Utility toolkit (from IT Tools — all 86 tools rebuilt)

Work offline, never change the PC, need no confirmation and create no audit entry.

| Category | Count | Tools |
|---|---|---|
| Crypto | 11 | Token, hash text, bcrypt, UUID, ULID, encrypt/decrypt, BIP39, HMAC, RSA key pair, password strength, PDF signature |
| Converter | 20 | Date-time, integer base, Roman numeral, Base64 string, Base64 file, color, case, NATO alphabet, ASCII binary, Unicode, YAML to JSON, YAML to TOML, JSON to YAML, JSON to TOML, list, TOML to JSON, TOML to YAML, XML to JSON, JSON to XML, Markdown to HTML |
| Web | 16 | URL encoder, HTML entities, URL parser, device information, basic auth, meta tags, OTP code, MIME types, JWT parser, keycode info, slugify, HTML editor, user-agent parser, HTTP status codes, JSON diff, Outlook Safelink decoder |
| Images and Videos | 4 | QR code, WiFi QR code, SVG placeholder, camera recorder |
| Development | 14 | Git cheatsheet, random port, crontab, JSON prettify, JSON minify, JSON to CSV, SQL prettify, chmod, Docker run to Compose, XML formatter, YAML prettify, email normalizer, regex tester, regex cheatsheet |
| Network | 6 | IPv4 subnet, IPv4 address converter, IPv4 range expander, MAC lookup, MAC generator, IPv6 ULA |
| Math | 3 | Math evaluator, ETA, percentage |
| Measurement | 3 | Chronometer, temperature, benchmark builder |
| Text | 7 | Lorem ipsum, text statistics, emoji picker, string obfuscator, text diff, numeronym, ASCII art |
| Data | 2 | Phone parser, IBAN validator |

### 3. Monitoring

- **Live dashboard:** CPU, memory, disk, network, and temperature where available.
- **Health score:** one score with the reasons behind it.
- **Alerts:** Windows notifications for low disk, high load and stopped services.
- **History:** trends stored locally.

### 4. Security

- **Security audit:** firewall, Defender, updates, BitLocker, local admins, open ports.
- **Startup manager:** startup apps and scheduled tasks, with disable and restore options.
- **Guided fixes:** preview, apply and undo for each finding.

### 5. Automation (Phase 6)

- **Profiles:** one click runs a set of actions, such as a weekly clean-up.
- **Scheduler:** runs profiles through Windows Task Scheduler.
- **Reports:** HTML or PDF health, inventory and audit reports.

### 6. Remote (Phase 7)

- **Agent:** a Windows service that runs approved actions on each PC.
- **Dashboard:** device list, status, bulk actions and alerts in the browser.

### 7. Everywhere (cross-cutting)

- **Search and command palette (Phase 1):** jump to any tool or action.
- **Activity history (Phase 2):** read the audit log in the app, filter and export.
- **Dry run (Phase 2):** show what will change before it changes.

### 8. Platform basics (kept)

- Portable .exe and installer edition, both running elevated.
- Dark and light themes.
- Confirmations on risky actions.
- Admin indicator.
- Audit log of every change to the PC.

## Phases

| Phase | Scope | Status |
|---|---|---|
| 1 | Search and command palette | Defined |
| 2 | Activity history, dry run | Defined |
| 3–5 | To be defined (proposed: Windows tools, utility toolkit, monitoring and security) | **Open** |
| 6 | Automation: profiles, scheduler, reports | Defined |
| 7 | Remote: agent and browser dashboard | Defined |

## MVP (proposed — to confirm)

- App shell: portable and installer builds, elevated, dark and light themes, admin indicator
- Audit log with in-app activity history
- Search and command palette
- Dry run and confirmations for every change to the PC
- All 15 Windows tools with their fixes
- All 86 utility tools with security guardrails
- Basic monitoring dashboard and health score

## Out of Scope (proposed — to confirm)

- Non-Windows operating systems
- Mobile apps
- Cloud-hosted or multi-tenant SaaS version
- Online or internet-dependent utility tools
- Remote management features before the local app is stable (Phase 7)

## Constraints

- Delivered as a Windows .exe that runs as administrator.
- Technology stack: Electron, React, TypeScript, Vite and Tailwind CSS for the shell and UI; Python backend; PostgreSQL database; SQLite for local storage where needed.
- Utility tools must work fully offline.

## Success Criteria

An admin should be able to:

1. Install OpsForge, or run the portable .exe, and see clearly that it is running as administrator.
2. Find any tool or action in seconds with the command palette.
3. Run any of the 15 Windows tools, with a confirmation before every risky action and a dry-run preview of what will change.
4. See each change to the PC recorded in the audit log, then filter and export it.
5. Use all 86 utility tools with no internet connection, with no change to the PC and nothing typed into them saved.
6. Preview pasted HTML, Markdown or SVG with no script able to run.
7. View a live health dashboard with a score and the reasons behind it, and receive an alert for low disk, high load or a stopped service.
8. Run a security audit and apply a guided fix, then undo it.
9. Run a scheduled profile, such as a weekly clean-up, and receive an HTML or PDF report.
10. Manage multiple PCs from the browser dashboard and run an approved bulk action (Phase 7).

Each fix listed in the Windows tools table is verified as resolved.

## Open Questions

1. What belongs in Phases 3–5?
2. Which features make up the MVP?
3. What is explicitly out of scope for the first release?
4. Who are the first target users and how many machines should the first release support?
