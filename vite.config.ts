import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFile, mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

// GitHub Pages has no rewrite rules, so each route gets a copy of the app page.
// 404.html catches every other path; the old /dog-life/ page now opens the home page.
const routePages = ['album/index.html', 'dog-life/index.html', '404.html']

function routeCopies(): Plugin {
  let outDir = ''
  return {
    name: 'route-copies',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    async writeBundle() {
      for (const page of routePages) {
        await mkdir(dirname(resolve(outDir, page)), { recursive: true })
        await copyFile(resolve(outDir, 'index.html'), resolve(outDir, page))
      }
    },
  }
}

// Font packages also list .woff copies, which no current browser needs.
// A Once hook, so it runs after @import is inlined and before url() is resolved.
const woff2Only = {
  postcssPlugin: 'woff2-only',
  Once(root: { walkDecls: (prop: string, visit: (decl: { value: string }) => void) => void }) {
    root.walkDecls('src', (decl) => {
      decl.value = decl.value.replace(/,\s*url\([^)]*\.woff['"]?\)\s*format\(['"]?woff['"]?\)/g, '')
    })
  },
}

export default defineConfig({
  root: 'apps',
  css: { postcss: { plugins: [woff2Only] } },
  publicDir: resolve('public'),
  plugins: [react(), routeCopies()],
  build: {
    outDir: resolve('dist'),
    emptyOutDir: true,
    // The CSP refuses data: fonts, so even tiny font files stay separate files.
    assetsInlineLimit: (file) => (file.endsWith('.woff2') ? false : undefined),
  },
})
