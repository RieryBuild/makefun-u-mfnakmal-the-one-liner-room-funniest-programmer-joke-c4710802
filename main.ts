import fs from "node:fs";
import path from "node:path";

const LINE = "I asked how we invalidate the cache. The senior dev pointed at a sticky note: 'restart Redis if weird.'";

// Entry gate: the joke must be exactly one line of 1-140 chars.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`entry line must be a single line of 1-140 chars, got ${LINE.length} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), LINE, "utf8");
