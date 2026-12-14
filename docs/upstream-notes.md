# Upstream Notes

> Licence record and behaviour reference for the two source projects.
> `TASK-004` records the licences and the reuse decision. `TASK-005` adds the
> tool-by-tool inventory.

## Licence review

Reviewed on 2026-12-15 from each repository's `LICENSE`, `README` and package
metadata. This is an engineering record, not legal advice.

| Project | Repository | Snapshot reviewed | Declared licence | Reuse decision |
|---|---|---|---|---|
| Windows Power Tool | [agentTequila/windows-power-tool](https://github.com/agentTequila/windows-power-tool) | `main` at `4faf7dadc2951bc9dd847eb7752d79244d48a9a2`; release `v1.5.0` | PolyForm Noncommercial 1.0.0 | No source code or assets reused |
| IT Tools | [CorentinTh/it-tools](https://github.com/CorentinTh/it-tools) | `main` at `d505845f918e946ec300af7b36efc107e2f66e9e`; release `v2024.10.22-7ca5933` | GNU GPL v3 (`package.json` says `GNU GPLv3`) | No source code or assets reused |

License sources:

- [Windows Power Tool LICENSE](https://github.com/agentTequila/windows-power-tool/blob/4faf7dadc2951bc9dd847eb7752d79244d48a9a2/LICENSE)
  and [README](https://github.com/agentTequila/windows-power-tool/blob/4faf7dadc2951bc9dd847eb7752d79244d48a9a2/README.md).
- [IT Tools LICENSE](https://github.com/CorentinTh/it-tools/blob/d505845f918e946ec300af7b36efc107e2f66e9e/LICENSE)
  and [package.json](https://github.com/CorentinTh/it-tools/blob/d505845f918e946ec300af7b36efc107e2f66e9e/package.json).

### Windows Power Tool

- PolyForm Noncommercial 1.0.0 (SPDX identifier
  `PolyForm-Noncommercial-1.0.0`), copyright 2026 Windows Power Tool
  contributors.
- It is **source-available, not OSI-approved open source**. The licence grants
  rights only for noncommercial purposes. The README calls out that even
  internal business use by a company or managed service provider needs checking
  against the terms and may count as commercial.
- OpsForge targets IT administrators and managed IT service providers, so it
  cannot rely on that permission. Its code, tests, icons, screenshots and
  wording must not be copied.

### IT Tools

- GNU General Public License version 3 (`GPL-3.0`); the repository has no
  "or later" grant that we found, so treat it as GPL-3.0-only unless the owner
  confirms otherwise.
- Copying the code into OpsForge would make the distributed combined work
  subject to GPL-3.0's source-availability, notice and no-extra-restrictions
  conditions. OpsForge has no declared open-source licence, so that choice
  cannot be made implicitly.
- The tool ideas, standards and externally visible behaviour are not copied
  source code. We may inspect the applications and their public documentation
  to understand behaviour, then implement it independently.

### Combining the two

The two upstream licences are not compatible for code reuse across them: a
PolyForm noncommercial work cannot simply be combined with GPL-3.0 code and
distributed under either licence. Rebuilding avoids that problem.

## Reuse decision (ADR-034)

**No code or assets from either upstream repository will be copied into
OpsForge.** All 15 Windows tools and all 86 utility tools are rebuilt from the
PRD and independently written tests.

- Use the upstream READMEs, releases and running applications only to observe
  behaviour and confirm requirements.
- Do not copy source, tests, fixtures, translations, icons, artwork or long
  passages of documentation. Write our own descriptions and tests.
- Use public standards and known test vectors (for example RFCs, NIST vectors
  or published hash values), not upstream test code.
- Choose third-party packages independently, then review and pin their
  licences. Do not copy either project's dependency list as a set.
- Do not put "Windows Power Tool" or "IT Tools" branding into the product.
  Attribution belongs in these notes and in the final third-party notice once
  dependencies are chosen.
- If the owner later wants to reuse code, stop and add a new decision after a
  licence review. GPL-3.0 reuse would require OpsForge to be distributed under
  GPL-3.0 terms; PolyForm reuse would require permission from its licensor for
  commercial use.

This decision leaves OpsForge's own distribution licence open.

## Windows Power Tool inventory

Snapshot: `main` at `4faf7dadc2951bc9dd847eb7752d79244d48a9a2` and release
`v1.5.0`. The README, tool modules, audit module and runner were read. No
source was copied and the application was not run on this machine.

The current app is one elevated tkinter program with 15 tool screens. Its
actions use PowerShell command text and direct registry or filesystem access.
Many destructive actions have a plain confirmation dialog, but there is no
plan/dry-run model, typed high-risk confirmation, undo data, or confirmation
that is tied to a backend-verified plan. The audit log is a local JSONL file
written after the action; it is size-rotated, its failures are swallowed and it
has no hash chain.

| Tool | Current upstream behaviour | Known problem or OpsForge requirement |
|---|---|---|
| USB Guard | Reads and writes the Removable Disks class policy (`Deny_Read`, `Deny_Write`), reports allowed, blocked, write-protected or legacy-hidden state, and requires administrator rights. | No confirmation before blocking or allowing. PRD requires confirmation before blocking, plus preview, audit and undo. Windows Home does not expose the policy. |
| Windows Speedup | Clears temp folders, Recent, Prefetch and optionally the Recycle Bin. Selecting a browser clears its cache, storage and cookie files; it can close and relaunch browsers and schedule a 10-second reboot with a cancel control. | Browser cache, cookies and site data are one choice, so site data cannot be kept separately. Browsers are closed without a separate confirmation before closing. No preview and its delete helpers are not the shared protected/junction-safe deletion path. |
| Log Collector | Queries Application, System, Security and Setup logs for the last N minutes at selected levels and exports TXT, CSV or EVTX files. | The level list starts at 1, so level 0 Security events cannot be selected. The output path is placed into a PowerShell script without escaping. No path validation or preview. PRD requires level 0 and safe paths. |
| System Info | Collects OS, hardware, CPU, memory, disks, network, users, groups and uptime, then copies or saves a text report. | Group membership is found by testing every local group for every user, which is slow with many accounts. PRD requires a faster group lookup. |
| Network | Lists adapters, runs a live ping, flushes DNS, releases or renews DHCP, and applies DHCP or static addresses. Only the IP configuration change uses a confirmation dialog. | Release/renew actions have no confirmation of their own. There is no preview or undo for IP changes. PRD requires confirming release and loading adapters on open. |
| IP Scanner | Sweeps an IPv4 CIDR block up to 4096 addresses, merges ping and ARP results, lists unresponsive addresses, runs a TCP connect scan up to 4096 ports and copies a report. | Ping time is wall-clock time around the whole ping process, so it includes process start-up and is not the ICMP round-trip time. Public ranges get no warning. PRD requires true round-trip time and no false live hosts. |
| Console | Runs one-shot PowerShell or CMD commands, streams output, stops the process tree, keeps history in memory and opens a separate console window. | Commands are written to the audit log as the target, truncated but not redacted, so a typed secret can leak into the log. No input secret handling. PRD requires secrets out of the log and OpsForge requires the shared runner and redaction. |
| Installed Apps | Lists uninstall entries from the 64-bit and 32-bit HKLM views and the 64-bit HKCU view, searches, exports CSV, starts the uninstaller and can scan for leftover folders and registry keys. | The uninstaller is started detached and the leftover scan is offered immediately instead of waiting for it to exit. The HKCU 32-bit view is missing. Leftover removal uses direct recursive file and registry deletes without a protected list or junction checks. PRD requires waiting and correct 32-bit coverage. |
| Users & Groups | Lists local users and groups and can add, delete, enable, disable, reset passwords and change group membership. Destructive actions ask for confirmation; passwords are redacted from the displayed preview and audit detail. | Passwords are embedded in the PowerShell command text through `ConvertTo-SecureString`, so they reach a command line. There is no guard for the current user or the last administrator. PRD requires passwords through direct APIs and never on a command line. |
| Processes | Lists processes with PID, cumulative CPU time, memory and executable path, supports search, and ends a process after confirmation. | CPU is total CPU seconds, not a CPU percentage, and there is no process tree. PRD requires both. OpsForge also needs protected-process checks before ending a task. |
| Services | Lists services with status and startup type, with confirmed start, stop, restart and startup-type changes. | No dependency or dependent information and no dependency-aware plan. PRD requires dependencies to be shown. |
| Disk & Cleanup | Lists fixed and removable drives with capacity, free space and filesystem, and opens Windows Disk Cleanup. | No PRD fix is listed. In OpsForge the launch still has to be an Action because it leads to machine changes. |
| Space Analyzer | Scans a drive, ranks folders and largest files with progress, ETA and cancel, deletes a confirmed selection, skips locked files, and blocks several system locations with cleanup exceptions. | The protected list is shorter than the list OpsForge requires, and deletion does not resolve every junction or reparse point safely. There is no undo or plan preview. PRD requires a longer protected list and junction-safe deletion. |
| Restore Point | Lists restore points and creates one after confirmation through PowerShell. | Does not explain Windows' 24-hour restore-point limit. No plan, undo or typed confirmation. PRD requires the explanation. |
| License Info | Reads Windows edition, product key and activation status, reads Office licence status through OSPP, allows copying the result and opens activation settings. | The full product key is shown immediately and can be copied without a reveal step or auto-hide. PRD requires hiding keys until revealed. OpsForge also requires the key never to enter logs or audit. |

### Windows Power Tool cross-cutting findings

- **Uses its own controls, not the OpsForge component set.** OpsForge will
  rebuild the screens with its shared components, change markers, risk edges,
  dry-run previews, confirmations and undo.
- **Actions are not plans.** Several operations build PowerShell text directly
  and run it. OpsForge requires the Action pipeline and the shared runner with
  argument lists, timeouts, cancellation and process-tree handling.
- **Input validation is uneven.** Usernames have a pattern and IP addresses are
  bounded, but other names and paths are passed through PowerShell quoting.
  OpsForge requires validation at the API boundary and again in each Action,
  with path and junction checks.
- **Audit is weaker than the OpsForge contract.** It records one line after the
  work, not intent before and outcome after; there is no hash chain and there is
  no verify function. Console commands are recorded without secret redaction.
- **Secrets need a different design.** Masked password dialogs and redaction of
  one audit field still leave passwords in command text. OpsForge will use
  Windows account APIs, redaction in the runner/logger and memory-only secret
  values.
- **Some upstream issues are already improved.** Most destructive buttons ask
  for confirmation, the Space Analyzer skips locked files and notices some
  junctions, and the Log Collector supports EVTX. These behaviours are useful
  references, but the PRD items above still need verification and tests in the
  rebuild.

## IT Tools inventory

Snapshot: `main` at `d505845f918e946ec300af7b36efc107e2f66e9e` and release
`v2024.10.22-7ca5933`. The tool registry, English labels and tool source folders
were read. The tool count is 86, grouped as Crypto 11, Converter 20, Web 16,
Images and videos 4, Development 14, Network 6, Math 3, Measurement 3, Text 7
and Data 2. The tools were not run and no source was copied.

### IT Tools cross-cutting findings

- **It is a hosted web application.** Each tool is a Vue screen plus TypeScript
  services in the browser. OpsForge rebuilds the screens in React and keeps the
  same offline, no-backend rule for utility tools. A source search found no
  network calls inside the tool folders, but OpsForge must enforce that at
  build and test time.
- **State is persisted in several tools.** The HTML editor stores its document
  in `localStorage`. UUID, ULID, token generator, MAC generator, regex tester
  and other tools keep settings in `localStorage` or URL query parameters.
  OpsForge utility tools must not persist inputs; HTML content and all
  secret-bearing values must be memory-only and cleared when leaving the tool.
- **Secret fields are not consistently protected.** The HMAC secret, encryption
  key, OTP secret, BIP39 material and bcrypt input are ordinary text fields,
  while basic auth and password strength use masked inputs. There is no common
  reveal control, 30-second auto-hide or clear-on-leave. The shared
  `SecretInput` component is required in OpsForge.
- **Security-relevant randomness is weak in places.** The token generator uses
  `Math.random`, and UUID v1 uses `Math.random` for clock/node fields. The
  token alphabet also omits `N` and `n`. OpsForge must use the Web Crypto
  random source, a complete alphabet and known-vector tests.
- **Some output is active content.** Markdown to HTML opens a new window and
  writes generated HTML with `innerHTML`; the HTML editor holds an HTML document
  and the SVG generator produces SVG. These paths require the sandboxed preview
  frame, strict CSP and sanitization in OpsForge.
- **Parsers and regular expressions run in the UI thread.** Regex testing
  compiles and executes user patterns with no backtracking limit. XML, YAML,
  JSON, TOML and PDF handling also need input-size, depth and time limits, with
  external entities disabled for XML.
- **Files and the camera use browser APIs directly.** PDF and Base64 file tools
  and the camera recorder need OpsForge's file type/size checks, content
  detection, explicit user action and scoped camera permission. The camera
  must stop its tracks when the tool is left.
- **The licence decision still applies.** None of the Vue components, services,
  tests, translations, icons or styles may be copied. Descriptions below are
  written summaries of observed behaviour.

### Crypto (11)

| Tool | Current upstream behaviour | Known problem or OpsForge guardrail |
|---|---|---|
| Token generator | Builds a token from selected character classes and length, with refresh and copy. | Uses `Math.random`; the alphabet omits `N`/`n`; settings are kept in URL query parameters. Needs a CSPRNG, complete alphabet, length bounds and no persistence. |
| Hash text | Hashes text with MD5, SHA-1, SHA-2, SHA-3 or RIPEMD-160 and shows the digest in a chosen encoding. | MD5 and SHA-1 are offered; make their weakness clear and never suggest them for password storage. Encoding is stored in a query parameter. |
| Bcrypt | Hashes text with bcrypt and compares a value with a supplied hash. | Plain text field; work runs synchronously in the UI and can freeze it. Needs masking and a worker or async path. |
| UUID generator | Generates NIL, v1, v3, v4 or v5 UUIDs in batches. | v1 uses `Math.random` for clock/node data; version and quantity persist locally. Needs a CSPRNG for random fields and controlled batch size. |
| ULID generator | Generates ULIDs with count/format choices. | Preferences persist locally. Verify the library's randomness and impose count limits. |
| Encrypt/decrypt text | Encrypts or decrypts with AES, TripleDES, Rabbit or RC4 using a text passphrase. | Legacy ciphers are offered and keys are plain fields. Use reviewed crypto, label legacy choices, use a documented key-derivation scheme and keep keys memory-only. |
| BIP39 passphrase generator | Generates or restores a mnemonic and derives a BIP39 seed passphrase. | Recovery words and passphrase are sensitive and shown in ordinary fields. Must use masked input, no persistence and published test vectors. |
| HMAC generator | Computes an HMAC with a chosen hash and secret. | Secret field is plain text. Needs masking, clear-on-leave and input limits. |
| RSA key pair generator | Generates an RSA private/public PEM pair at a chosen size. | Private key is displayed; generation may block the UI. Needs masking, a worker and a safe minimum size. |
| Password strength analyser | Shows password statistics and a brute-force crack-time estimate. | Model ignores dictionaries and breached-password data; present it as an estimate only. Keep the password masked and clear it. |
| PDF signature checker | Reads an uploaded PDF and lists signature details. | Parses hostile files in the browser. Needs size/depth limits, content-based type checks and no claim that a listed signature guarantees trust. |

### Converter (20)

| Tool | Current upstream behaviour | Known problem or OpsForge guardrail |
|---|---|---|
| Date-time converter | Converts between timestamp and common date/time formats. | Time-zone and locale assumptions must be explicit and tested. |
| Integer base converter | Converts numbers among bases including 2, 8, 10, 16 and 64. | JavaScript number precision loses very large integers; define bounds or use big integers. |
| Roman numeral converter | Converts numbers to Roman numerals and back. | Validate malformed numerals and enforce the supported numeric range. |
| Base64 string encoder/decoder | Encodes text to Base64 and decodes it back. | Validate malformed padding and limit input/output size. |
| Base64 file converter | Turns a chosen file into Base64, with preview/download options. | No OpsForge file-size or content checks. Enforce limits and never persist the file. |
| Color converter | Converts between hex, RGB, HSL and CSS colour names. | Validate alpha channels and malformed values. |
| Case converter | Changes letter case and naming conventions. | Locale-sensitive letters need explicit test cases. |
| NATO alphabet converter | Spells text as NATO phonetic words. | Define what happens to unsupported characters and digits. |
| Text to ASCII binary | Converts text to and from ASCII binary. | Define non-ASCII handling; do not silently corrupt Unicode. |
| Text to Unicode | Converts text to Unicode escapes and back. | Surrogate-pair and escape-format edge cases need tests. |
| YAML to JSON | Parses YAML and outputs JSON as the input changes. | Use safe parsing, size/depth limits and alias/cycle handling. |
| YAML to TOML | Converts YAML to TOML. | Report unsupported YAML constructs instead of silently dropping data. |
| JSON to YAML | Converts JSON to YAML. | Limit size/depth and handle key escaping. |
| JSON to TOML | Converts JSON to TOML. | Null, date and array-of-table mappings need explicit errors. |
| List converter | Transforms line/column data: transpose, prefix/suffix, reverse, sort, case and truncate. | Define newline/delimiter rules and cap large input. |
| TOML to JSON | Parses TOML and outputs JSON. | Date/time value types and parser limits need tests. |
| TOML to YAML | Parses TOML and outputs YAML. | Date/time mapping and parser limits need tests. |
| XML to JSON | Parses XML and converts it to JSON. | Disable external entities/DTDs, limit depth/size and define attribute/text mapping. |
| JSON to XML | Converts JSON to XML text. | Attribute/text conventions and escaping must be defined; show output as text, not HTML. |
| Markdown to HTML | Renders Markdown to HTML and offers a print-as-PDF window. | Output can contain active HTML; the print path writes to `innerHTML`. Use only the sandboxed preview, never the main UI. |

### Web (16)

| Tool | Current upstream behaviour | Known problem or OpsForge guardrail |
|---|---|---|
| URL encoder/decoder | Percent-encodes or decodes URL text. | Handle malformed percent sequences and limit size. |
| HTML entities | Escapes or unescapes HTML entities. | Unescaped output can become markup; render results as text. |
| URL parser | Breaks a URL into protocol, host, port, path, parameters and credentials. | A URL may contain a password; mask or avoid displaying it in logs. |
| Device information | Reads screen size, pixel ratio, user agent and similar browser properties. | Local read-only data; never send it anywhere or store it. |
| Basic auth generator | Builds a Base64 Authorization header from a name and password. | Base64 is not encryption; mask the password, keep the header memory-only and clear it on leave. |
| Meta tag generator | Generates Open Graph and social HTML meta tags. | Escape inserted values; never preview the result in the main UI. |
| OTP code generator/validator | Generates or pastes a Base32 secret and shows current, previous and next TOTP values and a key URI. | Secret is a plain field; uses system time. Mask it, use CSPRNG for new secrets and clear on leave. |
| MIME types | Looks up MIME types from extensions and the reverse. | Static data can age; it does not inspect file content. |
| JWT parser | Decodes a JWT header and payload and displays claims. | It decodes without verifying the signature or claims. Label that clearly and keep tokens out of logs and storage. |
| Keycode info | Shows key code, physical code, location and modifiers for a key press. | Capture only while this tool has focus; do not record keys elsewhere. |
| Slugify string | Turns text into a URL/file-safe slug. | Transliteration and locale settings need tests; the tool does not resolve name collisions. |
| HTML WYSIWYG editor | Edits HTML in a rich editor, formats it and stores the document locally. | Persists HTML in `localStorage` and handles active content. OpsForge must not persist it and only preview it in the sandboxed frame. |
| User-agent parser | Identifies browser, engine, OS, CPU and device from a UA string. | UA strings are spoofable; keep the bundled parser data current. |
| HTTP status codes | Reference list of HTTP status names and meanings. | Static reference data; keep it current and offline. |
| JSON diff | Compares two JSON values and shows their differences. | Large/deep inputs need limits; do not render values as HTML. |
| Outlook Safelink decoder | Extracts the target URL from an Outlook SafeLinks URL. | The decoded link can be malicious; show it as text and never open or fetch it automatically. |

### Images and videos (4)

| Tool | Current upstream behaviour | Known problem or OpsForge guardrail |
|---|---|---|
| QR code generator | Generates a QR code for text or a URL with colour and size options, then downloads it. | Validate sizes/colours and keep generation offline. |
| WiFi QR code generator | Encodes SSID, security type and password into a WiFi QR code. | The QR code exposes network credentials; mask the password, keep it memory-only and clear it on leave. |
| SVG placeholder generator | Generates a custom SVG placeholder for use in applications. | SVG can be active content; sanitize it and only render it inside the sandboxed frame. |
| Camera recorder | Captures photos or video with `getUserMedia` and lets the user save them. | Requests a camera. OpsForge must scope the permission to this tool, stop tracks on leave and never persist captures automatically. |

### Development (14)

| Tool | Current upstream behaviour | Known problem or OpsForge guardrail |
|---|---|---|
| Git cheatsheet | Displays a reference of common Git commands. | Static content; no execution. |
| Random port generator | Picks a random port above 1023. | Uses the shared `Math.random` helper and does not reserve the port. Use a CSPRNG and validate the range. |
| Crontab generator | Builds or validates cron expressions and shows a human-readable schedule. | Cron dialects and timezone behaviour differ; do not execute the schedule. |
| JSON prettify/format | Formats JSON into readable, indented output. | Reject invalid JSON clearly and cap large input. |
| JSON minify | Removes whitespace from JSON. | Same parser/limit requirements as prettify. |
| JSON to CSV | Detects headers and converts JSON records to CSV. | Nested data needs defined flattening; escape formula-like cells for spreadsheet users. |
| SQL prettify/format | Formats SQL with dialect-aware rules. | It is a formatter, not a validator or executor; limit very large input. |
| Chmod calculator | Computes permission bits and displays chmod commands. | Output is guidance only; verify octal/symbolic conversions. |
| Docker run to Compose | Parses a `docker run` command and produces Compose YAML. | Shell quoting and flag edge cases need tests; output is text and is never executed. |
| XML formatter | Pretty-prints XML. | Disable external entities/DTDs and limit depth/size. |
| YAML prettify/format | Formats YAML. | Safe parse/dump, alias/depth/size limits and no custom type construction. |
| Email normalizer | Normalizes an email address for comparison. | Provider-specific rules can change meaning; keep the transformation explicit. |
| Regex tester | Compiles a user pattern, runs it against sample text and displays matches. | Synchronous regex has no backtracking guard and can freeze the app. Use a time-limited worker or safe engine. |
| Regex cheatsheet | Displays a JavaScript regex reference. | Static content; no execution. |

### Network (6)

| Tool | Current upstream behaviour | Known problem or OpsForge guardrail |
|---|---|---|
| IPv4 subnet calculator | Parses a CIDR block and shows network, broadcast, host range and mask information. | Handle /31, /32 and invalid input; do not expand large ranges unnecessarily. |
| IPv4 address converter | Shows an IPv4 address as decimal, binary, hexadecimal or IPv6-mapped text. | Define leading-zero and invalid-address behaviour; enforce 32-bit bounds. |
| IPv4 range expander | Turns a start/end address pair into a valid CIDR range. | Cap range size and validate ordering. |
| MAC address lookup | Looks up a vendor/manufacturer from a MAC prefix. | Requires a bundled offline vendor database; review its licence and freshness and validate MAC syntax. |
| MAC address generator | Generates random MAC addresses with a chosen prefix, count, separator and case. | Uses lodash random bytes and persists settings. Use a CSPRNG and do not persist values. |
| IPv6 ULA generator | Derives an RFC 4193 ULA prefix from a timestamp and MAC with SHA-1. | Uses a non-secret timestamp/MAC recipe; validate the MAC and explain that it is not a secret. |

### Math (3)

| Tool | Current upstream behaviour | Known problem or OpsForge guardrail |
|---|---|---|
| Math evaluator | Evaluates mathematical expressions with functions and constants through mathjs. | Limit expression length/complexity/time; do not use JavaScript `eval`; restrict what expressions can define. |
| ETA calculator | Estimates an end time or duration from progress and rate. | Handle zero/negative rates, overflow and timezone assumptions. |
| Percentage calculator | Computes percentages and percentage changes. | Define rounding and divide-by-zero behaviour. |

### Measurement (3)

| Tool | Current upstream behaviour | Known problem or OpsForge guardrail |
|---|---|---|
| Chronometer | Starts, stops, resumes and records laps in the browser. | Use a monotonic clock and clear all state when leaving; do not persist. |
| Temperature converter | Converts among Kelvin, Celsius, Fahrenheit, Rankine, Delisle, Newton, Réaumur and Rømer. | Reject below-absolute-zero values and test rounding for each scale. |
| Benchmark builder | Accepts manually entered benchmark suites and sample values, computes averages/variance and exports Markdown or bullet lists. | It does not run benchmarks itself. Do not imply measured results, and do not persist suites as OpsForge currently requires. |

### Text (7)

| Tool | Current upstream behaviour | Known problem or OpsForge guardrail |
|---|---|---|
| Lorem ipsum generator | Generates placeholder paragraphs from a bundled word list. | Keep the word list bundled and cap generated length. |
| Text statistics | Reports character, word and byte counts and similar statistics. | Unicode grapheme and word-boundary rules need tests. |
| Emoji picker | Searches a bundled emoji list, copies emoji and shows code points. | Static data; no remote lookup. Emoji are tool output, not OpsForge interface decoration. |
| String obfuscator | Masks part of sensitive-looking text so it can be shared. | Obfuscation is not encryption and may be reversible. Add a clear warning and do not persist. |
| Text diff | Compares two texts and shows differences. | Limit large/deep inputs and do not render untrusted text as HTML. |
| Numeronym generator | Produces numeric abbreviations for words. | Define behaviour for short, empty and non-ASCII words. |
| ASCII art text generator | Converts text to ASCII art with multiple bundled fonts and styles. | Font licences need review; cap input and show output as preformatted text. |

### Data (2)

| Tool | Current upstream behaviour | Known problem or OpsForge guardrail |
|---|---|---|
| Phone parser and formatter | Parses, validates and formats phone numbers and shows country/type metadata. | Metadata ages; phone numbers are personal data. Keep processing local and do not store inputs. |
| IBAN validator and parser | Validates IBAN checksums, splits the country/BBAN and detects QR-IBAN. | Country rules age; keep validation data current and never send the IBAN anywhere. |

The inventory is complete for both snapshots: 15 Windows tools and 86 IT Tools,
with every PRD-required fix mapped to a current upstream gap or an OpsForge
implementation rule.
