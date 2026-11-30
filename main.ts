// The One-Liner Room: Funniest Programmer Joke — make.fun entry.
// Writes a single one-line programmer joke to entry.txt.
// Node 22, standard library only. Deterministic: same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I asked how we invalidate the cache. The senior dev pointed at a sticky note: 'restart Redis if weird.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
