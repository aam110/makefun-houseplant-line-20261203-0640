import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Houseplant's Complaint, One Line — a deadpan inventory report
// from the plant itself: leaf six is gone, and at this rate the
// countdown ends at a stick by Tuesday.
const LINE =
  "Lost leaf number six today. At this rate I will be a stick by Tuesday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
