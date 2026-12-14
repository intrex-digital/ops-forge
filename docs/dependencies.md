# Direct Dependencies

> Every direct package is pinned. Additions need a reason and a licence note.
> Transitive versions are fixed by the committed lockfiles.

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

`electron-vite` is a build tool, not a runtime dependency. The renderer is
bundled by Vite; Electron itself is provided by its own package at runtime.
