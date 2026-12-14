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
