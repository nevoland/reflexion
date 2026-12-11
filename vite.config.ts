/// <reference types="vitest" />
import { resolve } from "path";

import preact from "@preact/preset-vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import moduleList from "vite-plugin-module-list";
import tsconfigPaths from "vite-tsconfig-paths";

const { TARGET = "preact" } = process.env;

export default defineConfig({
  build: {
    outDir: "dist/demo",
  },
  // Each library gets its own dependency cache, so that both demos can be served at the same time
  cacheDir: resolve("node_modules/.vite", TARGET),
  clearScreen: false,
  define: {
    TARGET: JSON.stringify(TARGET),
  },
  plugins: [
    moduleList({
      mode: {
        extension: "js",
        language: "ts",
      },
      outputPath: resolve("lib/tools.ts"),
      rootPath: resolve("lib/tools"),
    }),
    moduleList({
      mode: {
        extension: "js",
        language: "ts",
      },
      outputPath: resolve("lib/components.ts"),
      rootPath: resolve("lib/components"),
    }),
    moduleList({
      mode: {
        language: "ts",
        type: true,
      },
      outputPath: resolve("lib/types.ts"),
      rootPath: resolve("lib/types"),
    }),
    moduleList({
      mode: {
        extension: "js",
        language: "ts",
      },
      outputPath: resolve("src/components.ts"),
      rootPath: resolve("src/components"),
    }),
    moduleList({
      mode: {
        extension: "js",
        language: "ts",
      },
      outputPath: resolve("src/tools.ts"),
      rootPath: resolve("src/tools"),
    }),
    tsconfigPaths({
      projects: [`./tsconfig.${TARGET}.json`],
    }),
    // The React plugin only overrides the `jsxImportSource` of `tsconfig.json`, which is Preact, when it is set explicitly
    TARGET === "preact" ? preact() : react({ jsxImportSource: "react" }),
  ],
  resolve: {
    // Prevents duplicate copies of the JSX library, for instance when `realue` is linked locally
    dedupe: ["preact", "react", "react-dom"],
  },
  test: {
    // Leaves the Playwright specs in `tests/` to Playwright
    include: ["lib/**/*.test.{ts,tsx}", "src/**/*.test.{ts,tsx}"],
  },
});
