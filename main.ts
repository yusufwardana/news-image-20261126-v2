// The World Today — 26 November 2026 (news-image-20261126-v2)
// Copies the entry image into the output directory.
// Standard library only; no network; deterministic.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
// The grader sets MAKEFUN_OUTPUT_DIR; default to ./out when run by hand.
// The output folder is created if missing and never deleted.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.jpg"), join(outDir, "entry.png"));
