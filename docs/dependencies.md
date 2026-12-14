# Direct Dependencies

> Every direct package is pinned. Additions need a reason and a licence note.
> Transitive versions are fixed by the committed lockfiles.

pnpm 12 records newly published direct packages in `minimumReleaseAgeExclude`
in `pnpm-workspace.yaml`. Keep those entries only while the pinned version is
intentional, and review them with the lockfile.

## Desktop

| Package | Version | Licence | Why |
|---|---|---|---|
| electron | 45.7.0 | MIT | Desktop shell and Windows integration |
| electron-vite | 6.0.0 | MIT | Builds the main, preload and renderer bundles with Vite |
| vite | 8.4.3 | MIT | Renderer dev server and production bundling |
| @vitejs/plugin-react | 6.3.1 | MIT | React JSX transform and development refresh |
| react | 19.3.1 | MIT | UI runtime |
| react-dom | 19.3.1 | MIT | React renderer |
| typescript | 5.9.3 | Apache-2.0 | Type checking; kept on 5.x because type-aware linting does not yet accept 7.x |
| @types/node | 26.6.12 | MIT | Node types for the Electron main process |
| @types/react | 19.3.4 | MIT | React types |
| @types/react-dom | 19.3.0 | MIT | React DOM types |
| @tailwindcss/vite | 4.3.5 | MIT | Tailwind integration for the Vite renderer build |
| tailwindcss | 4.3.5 | MIT | Utility CSS and the design-token mapping |
| @fontsource/ibm-plex-sans | 5.3.1 | OFL-1.1 | Bundled IBM Plex Sans (400, 500, 600) |
| @fontsource/ibm-plex-mono | 5.3.2 | OFL-1.1 | Bundled IBM Plex Mono (400, 500) |
| vitest | 5.1.2 | MIT | Desktop unit test runner |

## Repository tooling

| Package | Version | Licence | Why |
|---|---|---|---|
| eslint | 10.17.0 | MIT | Repository linting with type-aware TypeScript rules |
| @eslint/js | 10.0.1 | MIT | ESLint recommended JavaScript rules |
| typescript-eslint | 8.76.0 | MIT | TypeScript parser, plugin and type-aware rules |
| eslint-plugin-react-hooks | 7.1.1 | MIT | React hooks rules for the renderer |
| globals | 17.15.0 | MIT | Browser and Node global definitions for ESLint |
| prettier | 3.10.3 | MIT | Code formatting and format checks |

## Backend

| Package | Version | Licence | Why |
|---|---|---|---|
| hatchling | 1.33.0 | MIT | Build backend for the Python package |
| ruff | 0.17.7 | MIT | Python linting and format checks |
| mypy | 2.4.1 | MIT | Strict static type checking |
| pytest | 9.2.0 | MIT | Python test runner |
| fastapi | 0.168.1 | MIT | Local HTTP API framework |
| pydantic | 2.14.4 | MIT | Request and response validation models |
| uvicorn | 0.57.0 | BSD-3-Clause | Local ASGI server |
| httpx2 | 2.18.1 | BSD-3-Clause | HTTP client used by FastAPI's test client |

`electron-vite` is a build tool, not a runtime dependency. The renderer is
bundled by Vite; Electron itself is provided by its own package at runtime.
