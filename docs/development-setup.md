# Development Setup

> How the repository builds. Keep this file current when tooling changes.

## Tooling

These are the versions used to verify Phase 0. The repository pins the package
manager through `package.json` and the Python version range through
`backend/pyproject.toml`.

| Tool | Verified version | Used for |
|---|---|---|
| Node.js | 26.13.1 | pnpm and the UI toolchain |
| pnpm | 12.29.0 | JavaScript workspace |
| Python | 3.12.10 | Local backend |
| uv | 0.13.15 | Python workspace and environments |

Install the tools before running the commands below. Do not commit
`node_modules/` or `.venv/`.

## JavaScript workspace

`pnpm-workspace.yaml` includes `apps/*` and `packages/*`. Current members are
`apps/desktop`, `apps/dashboard` and `packages/contract`. The lockfile is
committed and must be updated with pnpm rather than edited by hand.

```sh
pnpm install --frozen-lockfile
pnpm -r list --depth -1
pnpm run test:commits
```

The root package also holds repository scripts such as the commit-message
tests. Feature dependencies belong in the package that uses them, not in the
root package.

## Python workspace

The root `pyproject.toml` is the uv workspace and `backend` is its first member.
The lockfile is committed. `backend/pyproject.toml` requires Python 3.12.

```sh
uv sync --locked
uv workspace list
```

Run Python tools through the workspace environment, for example
`uv run pytest` once the backend test setup is added in TASK-012.
