import { resolve } from 'node:path';

import react from '@vitejs/plugin-react';
import { defineConfig, externalizeDepsPlugin } from 'electron-vite';

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()],
    build: {
      rollupOptions: {
        input: { index: resolve('electron/main/index.ts') },
      },
    },
  },
  renderer: {
    root: resolve('src'),
    plugins: [react()],
    build: {
      rollupOptions: {
        input: { index: resolve('src/index.html') },
      },
    },
  },
});
