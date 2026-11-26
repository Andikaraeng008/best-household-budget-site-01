// Hearth & Ledger — best-household-budget-site-01 (Node 22, standard library only).
// The site is app/: plain static files a browser opens at app/index.html (ES modules,
// one CSS file, no build step, nothing loaded over the network). This program hands
// it in: it copies app/ and screenshots/ from beside this file to /output and writes
// /output/dossier.json with the vendored make.fun library, which the scorer rebuilds
// byte for byte. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The program writes only to the output directory (never into the repo itself:
// the grader mounts the repo read-only) and runs twice with identical bytes.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly instead of handing in a broken bundle: the site must open at
// app/index.html, and the screenshots must exist before anything is copied.
if (!existsSync(join(here, "app", "index.html"))) {
  throw new Error("app/index.html is missing — refusing to build an empty entry");
}
if (!existsSync(join(here, "screenshots"))) {
  throw new Error("screenshots/ is missing — the entry needs 3 or 4 screenshots");
}

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the bytes;
// the others refuse an entry the scorer would refuse (more than 4 screenshots or one
// over 256 KiB; more than 993 files and directories in app/ or 16 MiB of app files).
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
