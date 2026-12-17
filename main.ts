import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I ate it so Santa wouldn't think we were rationing: an empty plate says abundance, one cookie says budget.";

function validateLine(line: string): void {
  if (!line.trim()) throw new Error("entry line is blank");
  if (/[\r\n]/.test(line)) throw new Error("entry line must be a single line");
  // Count Unicode code points, matching the character limit as a reader sees it.
  const characters = [...line].length;
  if (characters < 1 || characters > 120) {
    throw new Error(`entry line must be 1-120 characters, got ${characters}`);
  }
  if (/https?:|www\./i.test(line)) throw new Error("entry line must not contain a link");
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Clear the contents entry by entry; the output directory itself may be a
// mount point, so it must never be removed.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
