import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, in the office printer's own voice.
// Weary, literal, faintly passive-aggressive: the jam reframed as the
// machine's only break, counted in the sheets it has fed, and the thump
// it gets thanked with.
const LINE =
  "The jam is the only break I've had in 41,209 pages, and you still thump me for it.";

// Fail loudly rather than shipping an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 240 || LINE.trim() === "") {
  throw new Error(
    `entry line must be 1-240 non-blank characters, got ${LINE.length}`,
  );
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
