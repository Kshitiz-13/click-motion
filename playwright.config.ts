import { defineConfig, devices } from "@playwright/test";

// The production build, on its own port, so tests can run while the demo is open.
const url = "http://127.0.0.1:4322";

export default defineConfig({
  testDir: "test/browser",
  fullyParallel: true,
  workers: 3,
  use: { baseURL: url },
  projects: [
    { name: "chromium", use: devices["Desktop Chrome"] },
    { name: "firefox", use: devices["Desktop Firefox"] },
    { name: "webkit", use: devices["Desktop Safari"] },
  ],
  webServer: { command: "npx vite build && npx vite preview --host 127.0.0.1 --port 4322 --strictPort", url },
});
