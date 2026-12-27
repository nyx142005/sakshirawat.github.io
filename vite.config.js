import { rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const repoRoot = fileURLToPath(new URL('.', import.meta.url))

// GitHub Pages serves the root of the main branch, so the build is written there:
// index.html and assets/ in the repo root are generated, the source lives in app/.
// emptyOutDir must stay false, otherwise a build would wipe the whole repo.
const cleanBuiltAssets = {
  name: 'clean-built-assets',
  apply: 'build',
  buildStart() {
    rmSync(`${repoRoot}assets`, { recursive: true, force: true })
  },
}

export default defineConfig({
  root: 'app',
  base: './',
  plugins: [react(), cleanBuiltAssets],
  build: {
    outDir: repoRoot,
    emptyOutDir: false,
    // Keep the layout working on older phones (the default drops iOS before 16.4).
    target: ['es2020', 'safari14', 'chrome87', 'firefox78'],
  },
})
