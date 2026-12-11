// Copies the Playwright HTML report into the build output so Netlify serves it at /playwright-report/.
// Replaces the abandoned `cpx` package (its chokidar/micromatch/braces chain has unfixed advisories).
// Skips quietly when no report exists, e.g. on a machine that hasn't run the e2e tests.
import { cpSync, existsSync } from "node:fs";

const src = "playwright-report";
const dest = "dist/playwright-report";

if (existsSync(src)) {
  cpSync(src, dest, { recursive: true });
  console.log(`Copied ${src} -> ${dest}`);
} else {
  console.log(`No ${src} folder; skipping report copy`);
}
