import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages project site: https://<username>.github.io/velavan/
export default defineConfig({
  base: '/velavan/',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    // the three.js chunk is lazy-loaded on /capacities (desktop only)
    chunkSizeWarningLimit: 1000,
  },
})
