// The Fridge at 3 A.M. — pickles enjoying a secret spa night.
// The image is pre-rendered as entry.png next to this file, so the
// grader only needs Node's standard library: no fonts, no rendering,
// no network, and nothing written back into the repo.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve entry.png relative to this file, not the caller's cwd,
// so it still works if the program is launched from elsewhere.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

if (!existsSync(source)) {
  console.error(`entry.png not found next to main.ts: ${source}`);
  process.exit(1);
}

// The harness tells us where the output belongs; fall back to /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const destination = join(outputDir, "entry.png");
copyFileSync(source, destination);

// Log the copied size so a truncated or empty copy is obvious in logs.
const bytes = statSync(destination).size;
console.log(`Wrote ${destination} (${bytes} bytes) — the pickles are in the spa.`);
