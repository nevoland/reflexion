/// <reference types="vitest/config" />
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import preact from "@preact/preset-vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defaultClientConditions, defineConfig } from "vite";
import moduleList from "vite-plugin-module-list";

const { TARGET = "preact" } = process.env;

/**
 * TypeScript configuration of the JSX library, whose paths lead the `#` aliases to its adapters.
 */
const TSCONFIG_PATH = resolve(`tsconfig.${TARGET}.json`);

/**
 * Aliases from the paths of the TypeScript configuration. Vite applies them before looking up the `#` specifiers in the `imports` of `package.json`, which fails on those it misses.
 */
const ALIAS_LIST = Object.entries(
  JSON.parse(readFileSync(TSCONFIG_PATH, "utf8")).compilerOptions
    .paths as Record<string, [string]>,
).map(([name, [path]]) => ({
  find: new RegExp(`^${name}$`),
  replacement: resolve(path),
}));

export default defineConfig(({ mode }) => ({
  base: "/",
  build: {
    emptyOutDir: true,
    outDir: resolve("public"),
    reportCompressedSize: false,
    rollupOptions: {
      output: {
        assetFileNames: "[hash].[ext]",
        chunkFileNames: "[hash].js",
        entryFileNames: "[hash].js",
      },
    },
    sourcemap: true,
  },
  // Sets the dependency cache for each library so that both demos can be served at the same time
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
      outputPath: resolve("src/client/components.ts"),
      rootPath: resolve("src/client/components"),
    }),
    moduleList({
      mode: {
        extension: "js",
        language: "ts",
      },
      outputPath: resolve("src/client/tools.ts"),
      rootPath: resolve("src/client/tools"),
    }),
    tailwindcss(),
    TARGET === "preact" ? preact() : react(),
  ],
  publicDir: resolve("src/public"),
  resolve: {
    alias: ALIAS_LIST,
    conditions: [...defaultClientConditions, mode],
  },
  root: "src/client",
  test: {
    coverage: {
      include: ["lib/**/*.{js,ts,tsx}"],
      reporter: ["text"],
      thresholds: {
        // Raised by `npm test` whenever coverage improves, toward a goal of 80%
        autoUpdate: true,
        branches: 20.38,
        functions: 44.44,
        lines: 22.58,
        statements: 22.58,
      },
    },
    include: ["lib/**/*.test.{ts,tsx}", "src/**/*.test.{ts,tsx}"],
  },
  // Sets the `jsxImportSource` based on the JSX library
  tsconfig: TSCONFIG_PATH,
}));
