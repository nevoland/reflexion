import { defineConfig, devices } from "@playwright/test";

/**
 * JSX libraries of the fixture apps in `tests/fixtures/`, which import the package as published.
 * Run `node scripts/pack-fixtures.js` first, or `npm run test:package`, which does it.
 */
const LIBRARY_LIST = ["preact", "react"] as const;

/**
 * Port of the first library, the next ones taking the following ports.
 */
const PORT = 4183;

export default defineConfig({
  forbidOnly: Boolean(process.env.CI),
  projects: LIBRARY_LIST.map((library, index) => ({
    metadata: { library },
    name: `package-${library}`,
    use: {
      ...devices["Desktop Chrome"],
      baseURL: `http://localhost:${PORT + index}`,
    },
  })),
  reporter: "list",
  testDir: "tests",
  webServer: LIBRARY_LIST.map((library, index) => ({
    command: `npx vite build tests/fixtures/${library} && npx vite preview tests/fixtures/${library} --port ${PORT + index} --strictPort`,
    reuseExistingServer: false,
    url: `http://localhost:${PORT + index}`,
  })),
});
