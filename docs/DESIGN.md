# Design System

> DESIGN.md = HOW IT SHOULD LOOK AND FEEL.
> Companion to `PRD.md` (what and why) and `ARCHITECTURE.md` (how it works).
> Every screen, component and tool in OpsForge follows this file. If something is not covered here, extend this file first, then build.

## Design Direction

**Subject:** OpsForge is an administrator's workbench. It runs elevated and changes real machines, but it also holds 86 quick, harmless utilities. People use it for focused work, often under time pressure, often with sensitive data on screen.

**Feel:** calm, precise, trustworthy. Dense where the work is dense, quiet everywhere else.

**Style keywords:** Professional. Utilitarian. Quiet. Legible.

**The one memorable idea: the change boundary.**
The product's most important distinction is *"this looks at things"* versus *"this changes your PC"*. The design makes that boundary visible everywhere:

- Utility tools and read-only views are visually calm and neutral.
- Anything that can change the PC carries a consistent **change marker** (badge, action bar and risk edge, described below) and always passes through preview and confirmation.

Everything else stays restrained, so this one signal is never lost.

**Colour rules:**
- The accent colour means *navigation, selection and the primary action*. It is never decoration.
- Red, amber and green mean *risk and status only*. They are never used for decoration or branding.
- No gradients, glows or decorative colour washes.

## Typography

| Role | Typeface | Notes |
|---|---|---|
| Interface and text | **IBM Plex Sans** | 400, 500, 600 |
| Values, paths, code, hashes, IPs, logs | **IBM Plex Mono** | 400, 500 |

- Both fonts are **bundled with the app** (SIL OFL licence). OpsForge works offline and must never load fonts from the internet.
- Fallback stacks: `"IBM Plex Sans", "Segoe UI Variable", "Segoe UI", system-ui, sans-serif` and `"IBM Plex Mono", "Cascadia Mono", Consolas, monospace`.
- Use mono only for content that is *data* (a path, a key, a command, an IP address, log text). Never for headings, buttons or ordinary labels.
- Numbers in tables, charts and metrics use tabular figures (`font-variant-numeric: tabular-nums`).
- Sentence case everywhere. No ALL CAPS labels, no letter-spaced eyebrow labels above headings.
- Prose lines stay under 80 characters.

### Type scale

| Token | Size / line height | Weight | Use |
|---|---|---|---|
| `text-title` | 24 / 32 | 600 | Page title (one per page) |
| `text-heading` | 18 / 26 | 600 | Section heading |
| `text-subheading` | 15 / 22 | 600 | Panel title, dialog title |
| `text-body` | 14 / 22 | 400 | Default text |
| `text-control` | 14 / 20 | 500 | Buttons, tabs, menu items |
| `text-small` | 13 / 20 | 400 | Table cells, helper text, captions |
| `text-micro` | 12 / 16 | 400 | Badges, status bar, timestamps |
| `text-mono` | 13 / 20 | 400 | Data values |

## Colour

Colours are CSS variables in `src/lib/theme.css`, mapped into Tailwind. Components use **tokens only**, never raw hex values.

### Light theme

| Token | Value | Use |
|---|---|---|
| `--bg-app` | `#F5F6F8` | App background |
| `--bg-surface` | `#FFFFFF` | Panels, tables, dialogs |
| `--bg-sunken` | `#ECEEF2` | Inputs area, code blocks, table header |
| `--border` | `#D8DCE3` | Dividers, outlines |
| `--border-strong` | `#7D8998` | Input borders, focus-adjacent edges |
| `--text` | `#14181F` | Primary text |
| `--text-muted` | `#4F5B6B` | Secondary text |
| `--accent` | `#0A6C8F` | Primary action, selection, links, focus ring |
| `--accent-hover` | `#085A77` | Accent hover/pressed |
| `--accent-subtle` | `#E3F2F7` | Selected row, active nav background |
| `--on-accent` | `#FFFFFF` | Text on accent |
| `--danger` | `#B42318` | Destructive actions, errors |
| `--danger-subtle` | `#FDECEA` | Error and high-risk backgrounds |
| `--on-danger` | `#FFFFFF` | Text on a solid destructive action |
| `--warning` | `#9A5B00` | Warnings, medium risk |
| `--warning-subtle` | `#FFF3DC` | Warning backgrounds |
| `--success` | `#1B7A3D` | Success, healthy |
| `--success-subtle` | `#E6F4EA` | Success backgrounds |

### Dark theme

| Token | Value |
|---|---|
| `--bg-app` | `#0F1318` |
| `--bg-surface` | `#171C23` |
| `--bg-sunken` | `#0B0E12` |
| `--border` | `#2A323D` |
| `--border-strong` | `#6F7C8E` |
| `--text` | `#E6E9EE` |
| `--text-muted` | `#9AA6B5` |
| `--accent` | `#3CB4DC` |
| `--accent-hover` | `#66C6E6` |
| `--accent-subtle` | `#0F2A35` |
| `--on-accent` | `#04202B` |
| `--danger` | `#FF7A6E` |
| `--danger-subtle` | `#3A1714` |
| `--on-danger` | `#04202B` |
| `--warning` | `#F2B24C` |
| `--warning-subtle` | `#33260C` |
| `--success` | `#4CC380` |
| `--success-subtle` | `#0F2A1C` |

**Contrast requirement:** body text and meaningful UI must meet WCAG 2.2 AA (4.5:1 text, 3:1 UI components and focus indicators) in both themes. Verify every pairing with a contrast checker when the tokens are implemented; adjust the value, not the requirement.

**Contrast verification (2026-12-15):** Every semantic text pair was checked in both themes, including text, muted text, accent, and status colours on all background and subtle-background tokens. The lowest text ratio is 4.64:1; `--on-danger` on `--danger` is 6.57:1 in light and 6.63:1 in dark. `--border-strong` was darkened in both themes and now has at least 3.06:1 against every surface and subtle background; the accent focus ring has at least 5.4:1 against the app and surface backgrounds. `--border` remains a low-contrast divider and must never be the only boundary of an interactive control.

### Theme behaviour

- Three options: **System** (default), **Light**, **Dark**. Stored in local settings.
- Light and dark have equal quality; never design for one and invert for the other.
- Support Windows high-contrast mode (`forced-colors`): borders and focus rings must remain visible without relying on background colour.

### Charts and data colour

- Series colours (colour-blind-safe, same order everywhere): `#0A6C8F` / `#3CB4DC` (accent family first), then `#B26A00`, `#6E4BA8`, `#1B7A3D`, `#8A5A44`. Dark theme uses lighter tints of the same hues.
- Each series also gets a different line style or marker, so colour is never the only distinction.
- Status colours (red, amber, green) are used on charts only for thresholds and alert states.

## Layout

### App shell

```
┌──────────────────────────────────────────────────────────────────────┐
│ ◧ OpsForge        [ Search tools and actions…  Ctrl+K ]   🛡 Administrator │  Title bar
├───────────────┬──────────────────────────────────────────────────────┤
│ Nav           │ Page title                        [Secondary] [Primary] │
│  Dashboard    │ One-line description        ▸ Changes this PC           │
│  Admin tools  │ ──────────────────────────────────────────────────── │
│  Security     │                                                      │
│  Automation   │   Content                                            │
│  Utilities    │                                                      │
│  Activity     │                                                      │
│               │                                                      │
├───────────────┴──────────────────────────────────────────────────────┤
│ Status: host · uptime · last health score          Theme · Version  │  Status bar
└──────────────────────────────────────────────────────────────────────┘
```

- **Title bar:** app name, command palette field (Ctrl+K opens it), **admin indicator**.
- **Navigation:** left, 232px, collapses to 56px icons below 1100px window width. Groups: Dashboard, Admin tools, Security, Automation, Utilities, Activity history. Active item uses `--accent-subtle` and an accent left edge.
- **Content:** left-aligned, max content width 1200px for forms and prose; tables and dashboards use the full width.
- **Status bar:** quiet, 28px, `text-micro`.
- Minimum window size 900 × 600.

### Spacing and shape

- 4px spacing grid. Standard gaps: 8, 12, 16, 24, 32.
- Page padding 24px (16px when the window is narrow).
- **Radius by role (not one radius for everything):** inputs, buttons, badges-as-chips: **6px**; panels and tables: **8px**; dialogs and command palette: **12px**; status pills: fully round (status only).
- **Elevation:** surfaces are separated by border and background tone, not shadow. Shadows only for things that float (menus, dialogs, command palette, toasts): `0 8px 24px rgba(0,0,0,.18)`.
- **Panels, not card piles.** Group content in plain sections separated by headings and dividers. Use a bordered panel only for a self-contained object (a device, a finding, a restore point). Do not wrap every block in a card.

## The Change Boundary (signature components)

### Change marker

Every tool page header shows exactly one marker:

| Marker | Meaning | Look |
|---|---|---|
| **Read-only** | Looks at the PC, changes nothing | Neutral badge, eye icon |
| **Changes this PC** | Can modify the PC; goes through preview and confirmation | Accent-outlined badge, shield-check icon |
| **Offline utility** | Runs only in the app; touches nothing | Neutral badge, plug icon; appears on the 86 utility tools |

Markers always combine **icon + text**, never colour alone.

### Risk levels

| Risk | Used for | Visual edge | Confirmation |
|---|---|---|---|
| Low | Reversible, small (disable a startup item) | None | Inline, undo available in the toast |
| Medium | Wider or harder to reverse (stop a service, clear caches) | Amber left edge on the action bar | Confirmation dialog with preview |
| High | Destructive or locks things (delete files or users, block USB, release IP) | Red left edge on the action bar | Confirmation dialog with preview **and** a typed confirmation |

Each risk level uses an icon as well (info, warning triangle, octagon).

### Action bar

When a tool has a pending change, a bar docks at the bottom of the content area: count of items affected, risk level, `Preview changes` (secondary) and the action (primary or destructive). The bar is hidden when nothing is selected.

### Dry-run preview

- Opens in a panel or dialog titled with what will happen ("Review 14 changes").
- Banner at the top: **"Nothing has been changed yet."**
- Table of changes: item, current value → new value, risk icon. Mono type for values.
- Footer: `Cancel` (secondary), then the action button named for the real action ("Apply 14 changes", "Delete 3 files").
- After applying: per-item results with success and failure listed separately, plus an `Undo` button when undo is available.

### Admin indicator

Shown in the title bar at all times: shield icon and the word **Administrator**, on `--accent-subtle`. If the app ever runs without elevation, replace it with a warning-coloured **"Not elevated — some tools won't work"** badge and show a banner explaining how to restart as administrator.

## Components

### Buttons

| Variant | Look | Use |
|---|---|---|
| **Primary** | Solid `--accent`, `--on-accent` text | The one main action in a view |
| **Secondary** | `--bg-surface`, 1px `--border-strong`, `--text` | Other actions, Cancel, Preview |
| **Ghost** | No border or fill; hover uses `--bg-sunken` | Toolbar, icon buttons, low-emphasis |
| **Destructive** | Solid `--danger`, `--on-danger` text | Delete, block, end, remove |
| **Destructive outline** | `--danger` text and border | Destructive action that is not the main one |

- Sizes: small 28px, medium 32px (default), large 40px. Radius 6px. Horizontal padding 12px (16px large).
- **One primary action per view.** Destructive buttons never sit in the primary position by default; in a confirmation dialog they do.
- States: default, hover, pressed, focus-visible, disabled, loading (spinner replaces the icon, label stays, width does not change, button is not clickable).
- Icons: Lucide, 16px in buttons, 20px elsewhere, stroke 1.5. Icon-only buttons always have a tooltip and `aria-label`.
- Button labels say exactly what happens: **"Block USB storage"**, **"Delete 14 files"**, **"Save changes"**. Never "OK", "Submit" or "Yes".

### Forms and inputs

- Height 32px, radius 6px, 1px `--border-strong`, `--bg-surface` background (`--bg-sunken` in dark theme dialogs if needed for separation).
- **Labels are always visible and above the field.** Placeholders are examples, never labels.
- Helper text under the field in `text-small` muted; error text replaces it in `--danger` with an icon.
- Required fields are marked in the label text ("(required)"), not only with an asterisk.
- Group related fields with a heading or fieldset. One column by default; two columns only for short related pairs.
- Passwords, keys and tokens: masked by default, a **Reveal** toggle with an eye icon, auto-hide after 30 seconds and on leaving the tool. Revealing is not logged. A small note appears on tools that handle secrets: "Typed values are not saved."
- Mono type for inputs that hold code, paths, hashes or IPs.
- Validation runs on blur and on submit, not on every keystroke, except for live utility tools that evaluate as you type.

### Tables

- Row height 32px (comfortable 40px, user setting). Sticky header on `--bg-sunken`. No zebra stripes; row hover uses `--bg-sunken`.
- Sortable columns show a direction icon. Selected rows use `--accent-subtle`.
- Numeric columns right-aligned with tabular figures. Paths and values use mono and truncate in the middle with a tooltip.
- Search and filter bar above the table; result count next to it.
- Lists over about 200 rows are virtualised.
- Every table has loading, empty and error states.

### Dialogs

- Radius 12px, width 480px (640px for previews), overlay `rgba(0,0,0,.5)`.
- Title says what is being decided. Body shows the consequence. Buttons right-aligned: Cancel (secondary), then the action.
- Focus moves into the dialog on open, is trapped, Escape closes it, and focus returns to the trigger.
- High-risk dialogs require typing a confirmation word or the item count before the destructive button enables.

### Toasts and banners

- Toasts: bottom right, 5 seconds, pause on hover, never for errors that need a decision. They reuse the action's verb: the button says "Apply fix", the toast says "Fix applied" with an **Undo** link where possible.
- Banners: inline at the top of the content area for persistent states (not elevated, backend offline, alerts active).

### Status badges

Small pill, icon + text, `text-micro`: Healthy, Warning, Critical, Stopped, Running, Disabled. Colour follows the status tokens; the icon and the word carry the meaning too.

### Navigation and command palette

- Command palette (Ctrl+K): centred, 12px radius, 560px wide, fuzzy search across tools and actions, grouped by *Tools*, *Actions*, *Recent*, shows each result's change marker, keyboard-only operation.
- Tabs for sub-views within a tool; no more than six.
- Breadcrumbs only for deep views.

### Monitoring widgets

- Live metrics: large number with unit and label, sparkline beneath. Not wrapped in a repeating card grid; arranged in a single dashboard grid with consistent panel treatment.
- **Health score:** the number plus a list of reasons ("Disk C: is 92% full", "Firewall is off"), sorted by impact. Each reason links to the fix.
- Thresholds are drawn on charts. Updates animate only the value change (no entrance animation).

## Tool Page Templates

### Admin tool

```
Page title                                   [Secondary]  [Primary]
One-line description      ▸ Changes this PC
──────────────────────────────────────────────────────────────
Toolbar: search · filters · refresh
Table or content
──────────────────────────────────────────────────────────────
Action bar (only when changes are pending)
```

### Utility tool

```
Page title
One-line description      ▸ Offline utility
──────────────────────────────────────────────────────────────
Input (left or top)            │  Output (right or below)
                               │  [Copy]
```

- Results update as you type where fast; otherwise a clear primary button.
- Every output has a Copy button that confirms ("Copied").
- Previews of pasted HTML, Markdown or SVG show a quiet note: "Previewed in a locked frame. Scripts do not run."

## UX Requirements

### Responsive behaviour

- **Desktop app:** resizes from 900 × 600 upward. Below 1100px wide the navigation collapses to icons; below 1000px two-column layouts stack.
- **Remote browser dashboard (Phase 7):** fully mobile responsive from 360px. Navigation becomes a drawer, tables become stacked rows, touch targets are at least 44px.
- Respect Windows display scaling (100% to 200%) and text zoom; nothing may clip or overlap.

### State rules

Every screen and component handles all of these:

| State | Requirement |
|---|---|
| **Loading** | Skeleton rows for lists and tables; spinner in buttons; determinate progress bar for scans and cleanups, with a **Cancel** button and a live count. Nothing blocks the window. |
| **Empty** | Says what would be here, why it is empty, and offers the next step ("No restore points yet. Create a restore point before making changes."). |
| **Error** | Says what went wrong in plain words, why if known, and how to fix it. No apology, no vague text, no stack traces. A **Show details** disclosure gives a redacted technical message and a **Copy details** button. |
| **Success** | Confirms the result using the same verb as the action; offers Undo where available. |
| **Partial failure** | Lists successes and failures separately, with a reason for each failure and a **Retry failed** action. |
| **Permission denied** | Names the missing permission and how to get it. |
| **Backend unavailable** | Banner: "OpsForge can't reach its background service." with **Restart service**. |
| **Disabled** | Disabled controls explain why on hover or focus. |

### Accessibility

- Target **WCAG 2.2 AA**.
- Full keyboard operation. Logical tab order. Visible focus: 2px `--accent` ring with 2px offset on every interactive element.
- Documented shortcuts: Ctrl+K palette, Ctrl+F focus search, Esc closes dialogs, F5 refresh.
- Forms: visible labels, errors linked with `aria-describedby`, error summary focuses on submit failure.
- Live regions (`aria-live`) for toasts, progress, alerts and monitoring status changes.
- Colour is never the only signal; icons and text accompany every status and risk colour.
- Respect `prefers-reduced-motion`, `prefers-color-scheme` and `forced-colors`.
- Dialogs, menus and the palette follow ARIA authoring practices (roles, focus trap, return focus).
- Interactive hit area at least 28px on desktop, 44px on touch.

### Motion

- Motion answers a user action: opening a panel, expanding a row, confirming a result. 120–160ms, ease-out.
- No entrance animations on page load, no hover-lift on panels, no decorative motion.
- Progress and live-data indicators may animate; they stop under reduced motion.

## Content and Voice

- Plain, direct, sentence case. Active voice. Name things by what users understand ("Startup apps", not "autorun registry entries").
- An action keeps one name through the whole flow: button "Disable startup app", confirmation "Disable 3 startup apps", toast "3 startup apps disabled".
- Errors state what happened and what to do, without apologising: "Couldn't stop Print Spooler. Another service depends on it. Stop Fax first, or stop both."
- Empty states invite action. Confirmations state consequences, not mood.
- Utility tools use the tool's real name from the PRD (for example "JWT parser").

## Iconography

- Lucide icons only, 1.5 stroke, 16/20px. One icon per concept across the app (for example the shield always means administrator or protected-change).
- No emoji in the interface.

## Implementation

### Tailwind mapping (`apps/desktop/src/lib/theme.css`)

Tailwind 4 is configured CSS-first. The design tokens above live in `theme.css`
as CSS variables and are mapped into Tailwind utilities with `@theme inline`;
there is no `tailwind.config.ts`. The type-scale tokens (`--text-title` through
`--text-mono`) and the data-theme selector are defined in the same file.

```css
@import "tailwindcss";

@theme inline {
  --color-app: var(--bg-app);
  --color-surface: var(--bg-surface);
  --color-sunken: var(--bg-sunken);
  --color-line: var(--border);
  --color-line-strong: var(--border-strong);
  --color-ink: var(--text);
  --color-muted: var(--text-muted);
  --color-accent: var(--accent);
  --color-accent-hover: var(--accent-hover);
  --color-accent-subtle: var(--accent-subtle);
  --color-accent-on: var(--on-accent);
  --color-danger: var(--danger);
  --color-danger-subtle: var(--danger-subtle);
  --color-danger-on: var(--on-danger);
  --color-warning: var(--warning);
  --color-warning-subtle: var(--warning-subtle);
  --color-success: var(--success);
  --color-success-subtle: var(--success-subtle);

  --font-sans: "IBM Plex Sans", "Segoe UI Variable", "Segoe UI", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", "Cascadia Mono", Consolas, monospace;

  --radius-control: 6px;
  --radius-panel: 8px;
  --radius-dialog: 12px;
}
```

The token block in `theme.css` is the only place raw colour values may appear.
Light tokens are on `:root`; dark tokens apply through the system
`prefers-color-scheme` media query and through `data-theme="dark"`. The theme
switcher sets `data-theme` to the resolved light or dark value, so the colour
scheme and the `dark:` variant agree.

### Rules for building

1. Use tokens only: no raw hex values, no arbitrary Tailwind sizes in feature code.
2. Build every UI element from `src/components/` (Button, Input, Table, Dialog, Badge, ConfirmDialog, DryRunPreview, ActionBar, EmptyState, ErrorState, Skeleton). If a component is missing, add it there first.
3. Feature folders never define their own button, card, dialog or colour styles.
4. Every new screen is checked against the state table, the accessibility list and both themes before it is considered done.

## Open Questions

1. Confirm the accent colour (a cool teal-blue) and the IBM Plex typefaces, or provide brand colours and fonts to replace them.
2. Will the interface need Bengali text support? If yes, add a Bengali font to the stacks and test line heights.
3. Should the app ship a compact density option for tables beyond the 32px / 40px rows?
4. Is there a logo or app icon, or should one be designed?
