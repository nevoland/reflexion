import { defineConfig, devices } from "@playwright/test";

/**
 * JSX libraries the demo runs with, each one served by Vite on its own port.
 */
const LIBRARY_LIST = ["preact", "react"] as const;

/**
 * Port of the first library, the next ones taking the following ports.
 */
const PORT = 5183;

export default defineConfig({
  forbidOnly: Boolean(process.env.CI),
  projects: LIBRARY_LIST.map((library, index) => ({
    metadata: { library },
    name: library,
    use: {
      ...devices["Desktop Chrome"],
      baseURL: `http://localhost:${PORT + index}`,
    },
  })),
  reporter: "list",
  testDir: "tests",
  webServer: LIBRARY_LIST.map((library, index) => ({
    // Bypasses the lock that keeps Vite from starting a second server for the same library, so that the tests can run while `npm run dev` is running
    command: `npx vite --port ${PORT + index} --strictPort --bypass-lock`,
    env: { TARGET: library },
    reuseExistingServer: !process.env.CI,
    url: `http://localhost:${PORT + index}`,
  })),
});
