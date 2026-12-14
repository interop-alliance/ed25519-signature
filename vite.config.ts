import { defineConfig } from 'vitest/config'

// Dedicated port for this package's dev server (Playwright's baseURL matches).
// Vite's default 5173 collides with other checkouts' dev servers, and Playwright
// would then reuse the foreign server and serve its SPA fallback instead of our
// TS modules. `strictPort` turns any remaining collision into a loud failure.
const DEV_SERVER_PORT = 5183

export default defineConfig({
  server: {
    port: DEV_SERVER_PORT,
    strictPort: true
  },
  test: {
    include: ['test/node/**/*.test.ts', 'src/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
      include: ['src/**/*.ts']
    }
  }
})
