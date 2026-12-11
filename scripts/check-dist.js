/* global process */
/**
 * Checks that each build in `dist/` only imports its own JSX library and the matching `realue` entry point:
 * the Preact build at the root of `dist/` imports `realue`, the React build in `dist/react/` imports `realue/react`.
 * Also checks that no `#` alias survived the build.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const DIST = "dist";
const REACT_DIST = join(DIST, "react") + sep;

const PREACT_ONLY = [/^preact(\/|$)/, /^@preact\//, /^realue$/];
const REACT_ONLY = [/^react(\/|$)/, /^react-dom(\/|$)/, /^realue\/react$/];

const SPECIFIER = /(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)["']([^"']+)["']/g;

function listFiles(directory) {
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name);
    return statSync(path).isDirectory() ? listFiles(path) : [path];
  });
}

function isForbidden(specifier, isReactBuild) {
  return (
    specifier.startsWith("#") ||
    (isReactBuild ? PREACT_ONLY : REACT_ONLY).some((pattern) =>
      pattern.test(specifier),
    )
  );
}

const fileList = listFiles(DIST).filter(
  (path) => path.endsWith(".js") || path.endsWith(".d.ts"),
);

const errorList = fileList.flatMap((path) => {
  const isReactBuild = path.startsWith(REACT_DIST);
  return [...readFileSync(path, "utf8").matchAll(SPECIFIER)]
    .map((match) => match[1])
    .filter((specifier) => isForbidden(specifier, isReactBuild))
    .map(
      (specifier) =>
        `${relative(".", path)} (${isReactBuild ? "React" : "Preact"} build) imports "${specifier}"`,
    );
});

if (errorList.length > 0) {
  process.stderr.write(`${errorList.join("\n")}\n`);
  process.exit(1);
}

process.stdout.write(
  `Checked ${fileList.length} files in ${DIST}/: each build only imports its own JSX library and \`realue\` entry point.\n`,
);
