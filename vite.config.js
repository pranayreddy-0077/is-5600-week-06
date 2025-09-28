// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,      // listen on all interfaces (needed in Codespaces/Replit)
    port: 3000,      // match your start script
    strictPort: false
  },
  preview: {
    host: true,
    port: 3000
  },
  test: {
    globals: true,
    environment: 'jsdom'
  }
})