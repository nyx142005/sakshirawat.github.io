import { rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const repoRoot = fileURLToPath(new URL('.', import.meta.url))

// GitHub Pages serves the root of the main branch, so the build is written there:
// index.html and assets/ in the repo root are generated, the source lives in app/.
// emptyOutDir must stay false, otherwise a build would wipe the whole repo.
// Vercel builds into dist/ instead (see vercel.json), and this cleanup leaves that alone.
let buildsIntoRepoRoot = false
const cleanBuiltAssets = {
  name: 'clean-built-assets',
  apply: 'build',
  configResolved(config) {
    buildsIntoRepoRoot = resolve(config.root, config.build.outDir) === resolve(repoRoot)
  },
  buildStart() {
    if (buildsIntoRepoRoot) rmSync(`${repoRoot}assets`, { recursive: true, force: true })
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
