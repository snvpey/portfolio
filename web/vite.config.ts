import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Local dev: Go dev server (cmd/dev) serves /api on :8080. On Vercel, /api is the Go functions.
  server: { proxy: { '/api': 'http://localhost:8080' } },
})
