import { writeFileSync, mkdirSync } from "node:fs";

// One sentence that makes a stranger smile. Gate: 1-280 chars, UTF-8.
// Judged on warmth and wit; one sentence only, no links, no wallet addresses.
const ENTRY =
  "You look like someone whose worst day still hasn't managed to cancel their smile — keep it, it's doing more work than you think.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {}
const text = ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n";
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
