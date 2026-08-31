import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import electron from 'vite-plugin-electron/simple'

// This is where a plain Vite + React project becomes an Electron project.
export default defineConfig({
  // Emit relative asset URLs (./assets/...) in the production build, so the
  // renderer still works when Electron loads it from a file:// path.
  base: './',

  plugins: [
    // React Fast Refresh + the automatic JSX transform, for everything in src/.
    react(),

    electron({
      main: {
        // Your source; compiled to dist-electron/main.js — the file that
        // package.json's "main" field points at, i.e. the main process entry.
        entry: 'electron/main.ts',
        vite: {
          build: {
            rollupOptions: {
              // Force CommonJS output + a stable filename, so behaviour never
              // depends on plugin-version defaults.
              output: { format: 'cjs', entryFileNames: 'main.js' },
            },
          },
        },
      },
      preload: {
        // Your source; compiled to dist-electron/preload.js.
        input: 'electron/preload.ts',
        vite: {
          build: {
            rollupOptions: {
              // Also CommonJS: a sandboxed preload script (Phase 4) is not
              // allowed to be an ES module, so we never want a .mjs here.
              output: { format: 'cjs', entryFileNames: 'preload.js' },
            },
          },
        },
      },
      // No `renderer` option, on purpose. That option would let renderer code
      // `import` Node.js built-ins directly. We deliberately keep the renderer a
      // locked-down browser; every privileged capability goes through preload.
    }),
  ],
})
