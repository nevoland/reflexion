/* global process */
/**
 * Packs the package as `npm publish` would, and extracts the tarball to `tests/fixtures/node_modules/reflexion/`.
 * The fixture apps in `tests/fixtures/` import it from there, and its own dependencies resolve from the root `node_modules/`.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const MODULES_PATH = join("tests", "fixtures", "node_modules");
const PACKAGE_PATH = join(MODULES_PATH, "reflexion");

rmSync(MODULES_PATH, { force: true, recursive: true });
mkdirSync(PACKAGE_PATH, { recursive: true });

// Also runs the `prepare` script, which builds the package
execFileSync("npm", ["pack", "--pack-destination", MODULES_PATH], {
  stdio: "inherit",
});

const tarball = readdirSync(MODULES_PATH).find((name) => name.endsWith(".tgz"));
if (tarball === undefined) {
  throw new Error(`No tarball found in ${MODULES_PATH}`);
}
const tarballPath = join(MODULES_PATH, tarball);
execFileSync("tar", [
  "-xzf",
  tarballPath,
  "-C",
  PACKAGE_PATH,
  "--strip-components=1",
]);
rmSync(tarballPath);

process.stdout.write(`Extracted ${tarball} to ${PACKAGE_PATH}/\n`);
