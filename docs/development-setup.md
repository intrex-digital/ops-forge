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

### Desktop app

The desktop app is built with electron-vite. Its main process source is under
`apps/desktop/electron/main` and its React renderer under `apps/desktop/src`.
Build output goes to `apps/desktop/out`, which is ignored by Git.

```sh
pnpm --filter @opsforge/desktop dev
pnpm --filter @opsforge/desktop build
pnpm --filter @opsforge/desktop start
```

`dev` starts the Vite renderer server and opens Electron with reload. `build`
produces the main and renderer bundles. `start` previews the built app.

TypeScript runs in strict mode with separate Node (main process) and web
(renderer) configurations. The renderer alias `@/` maps to `apps/desktop/src/`
and the main alias `@main/` maps to `apps/desktop/electron/main/`. Check types
with:

```sh
pnpm --filter @opsforge/desktop typecheck
```

Tailwind 4 is configured CSS-first in `apps/desktop/src/lib/theme.css`. That
file holds the light and dark design tokens and maps them to Tailwind
utilities; it is the only place raw colour values belong.

IBM Plex Sans and IBM Plex Mono are imported from the Fontsource packages in
`apps/desktop/src/lib/fonts.css`. Only the Latin subsets and the weights in
`DESIGN.md` are included. The font files are bundled by Vite and the app never
loads them from a network source.

### Repository checks

Run these from the repository root:

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm format:check
```

`pnpm format` rewrites the files Prettier owns. Docs, lockfiles and build output
are excluded in `.prettierignore`; do not reformat unrelated documents.

## Python workspace

The root `pyproject.toml` is the uv workspace and `backend` is its first member.
The lockfile is committed. `backend/pyproject.toml` requires Python 3.12.

```sh
uv sync --locked
uv workspace list
```

Run Python tools through the workspace environment, for example
`uv run --directory backend pytest`. The backend commands are:

```sh
uv run --directory backend ruff check .
uv run --directory backend ruff format --check .
uv run --directory backend mypy
uv run --directory backend pytest
```
