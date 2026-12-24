import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  const origin = env.VITE_SUPABASE_URL ? new URL(env.VITE_SUPABASE_URL).origin : ''
  const key = env.VITE_SUPABASE_PUBLISHABLE_KEY
  if (origin && env.VITE_SUPABASE_URL !== origin)
    throw new Error('Use a bare project origin without trailing slash')
  if (origin && !/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(origin))
    throw new Error('Expected HTTPS Supabase project URL')
  if (!!origin !== !!key || (key && !key.startsWith('sb_publishable_')))
    throw new Error('Set both VITE_SUPABASE_URL and a publishable key or leave both empty')
  const standalone = mode === 'album' || mode === 'dog-life'
  return {
    root: 'apps',
    envDir: process.cwd(),
    publicDir: resolve('public'),
    plugins: [
      react(),
      {
        name: 'api-origin',
        transformIndexHtml(html: string) {
          return origin
            ? html.replace(
                "connect-src 'self';",
                "connect-src 'self' " + origin + ' ' + origin.replace('https:', 'wss:') + ';',
              )
            : html
        },
      },
    ],
    build: {
      outDir: resolve(standalone ? 'dist-' + mode : 'dist'),
      emptyOutDir: true,
      rollupOptions: {
        input: standalone
          ? resolve('apps', mode, 'index.html')
          : ['apps/index.html', 'apps/album/index.html', 'apps/dog-life/index.html'].map((p) => resolve(p)),
        output: {
          manualChunks(id: string) {
            if (id.endsWith('/three.core.js')) return 'three-core'
          },
        },
      },
    },
  }
})
