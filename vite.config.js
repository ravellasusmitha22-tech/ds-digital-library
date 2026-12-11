import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Browsers block module scripts and absolute /assets paths on file:// URLs.
// This keeps the built site openable by double-clicking dist/index.html.
function openFromDisk() {
  return {
    name: 'open-from-disk',
    enforce: 'post',
    transformIndexHtml(html) {
      return html
        .replace(/<script type="module"([^>]*)>/g, (match, attrs) => {
          const clean = attrs.replace(/\s*crossorigin(?:=(?:"[^"]*"|'[^']*'|[^\s>]+))?/g, '')
          return `<script defer${clean}>`
        })
        .replace(/<link rel="modulepreload"[^>]*>/g, '')
    },
  }
}

// GitHub Pages builds dist/ through .github/workflows/deploy.yml;
// the relative base keeps that build portable under /<repo>/ as well as at a domain root.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), openFromDisk()],
  server: { host: '127.0.0.1', port: 5173 },
  preview: { host: '127.0.0.1', port: 4173 },
  build: {
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
      },
    },
  },
})
