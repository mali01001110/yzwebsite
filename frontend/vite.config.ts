/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import process from 'node:process'

const DJANGO_ORIGIN = 'http://127.0.0.1:8000'

// https://vite.dev/config/
export default defineConfig(() => ({
  plugins: [react()],

  // Assets stay at the root so one build runs unchanged under the dev server,
  // `vite preview`, and Django (which serves this directory via WHITENOISE_ROOT).
  base: '/',

  resolve: {
    // The repository root carries its own package.json with a *different*
    // React version, so two copies exist on disk. Without dedupe, whichever
    // package resolves the wrong one throws "Invalid hook call" at runtime.
    dedupe: ['react', 'react-dom'],
  },

  build: {
    rollupOptions: {
      output: {
        // React changes far less often than the app code; its own chunk keeps
        // the visitor's cached copy valid across content edits. Motion is left
        // to the bundler on purpose: pinning it into one chunk would pull the
        // lazily loaded animation features (animations/motionFeatures.ts) back
        // onto the critical path.
        manualChunks: (id: string) => {
          if (/node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'react'
          return undefined
        },
      },
    },
  },

  server: {
    host: true, // equivalent to 0.0.0.0
    port: Number(process.env.PORT) || 5173,
    // Lets the app call '/api/...' in development exactly as it does in
    // production, so no environment-specific base URL is needed.
    proxy: { '/api': DJANGO_ORIGIN, '/static/analytics': DJANGO_ORIGIN },
  },

  preview: {
    // Allow the host Render reported as blocked
    allowedHosts: ['yannzakpa.space'],
    // Bind to all interfaces so Render can detect the open port
    host: '0.0.0.0',
    // Use the PORT environment variable when available (Render sets $PORT)
    port: Number(process.env.PORT) || 4173,
    // Explicitly empty, not omitted: `preview.proxy` falls back to
    // `server.proxy`, and a static host running `vite preview` in production
    // cannot reach DJANGO_ORIGIN, so every proxied request would 502.
    proxy: {},
  },

  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
}))
