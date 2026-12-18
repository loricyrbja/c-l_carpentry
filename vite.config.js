import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Normal build:   npm run build
// One-file build: SINGLE=1 npm run build   (used for quick previews)
export default defineConfig(async () => {
  const plugins = [react()]
  const single = !!process.env.SINGLE
  if (single) {
    const { viteSingleFile } = await import('vite-plugin-singlefile')
    plugins.push(viteSingleFile())
  }
  return {
    plugins,
    build: { assetsInlineLimit: single ? 100000000 : 4096 },
  }
})
