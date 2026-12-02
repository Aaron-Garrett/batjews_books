import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `base: './'` keeps asset paths relative so the built site works from any
// sub-path (e.g. GitHub Pages at /batjews_books/). Routing is hash-based, so
// no server-side rewrite rules are needed.
export default defineConfig({
  plugins: [react()],
  base: './',
})
