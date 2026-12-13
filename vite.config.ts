/// <reference types="vitest/config" />
import { resolve } from "path";

import preact from "@preact/preset-vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import moduleList from "vite-plugin-module-list";

const { TARGET = "preact" } = process.env;

export default defineConfig({
  build: {
    outDir: "dist/demo",
  },
  // Sets the dependency cache for each library so that both demos can be served at the same time
  cacheDir: resolve("node_modules/.vite", TARGET),
  clearScreen: false,
  define: {
    TARGET: JSON.stringify(TARGET),
  },
  optimizeDeps: {
    entries: ["index.html"],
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
    tailwindcss(),
    TARGET === "preact" ? preact() : react(),
  ],
  resolve: {
    // Resolves the `#` aliases with the paths of the TypeScript configuration set below
    tsconfigPaths: true,
  },
  test: {
    include: ["lib/**/*.test.{ts,tsx}", "src/**/*.test.{ts,tsx}"],
  },
  // Configures the `#` aliases to its adapters, and sets the `jsxImportSource` based on the JSX library
  tsconfig: `tsconfig.${TARGET}.json`,
});
