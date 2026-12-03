import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The laptop's excuse, spoken in its own voice as it dies at 1%.
const LINE =
  "One percent left — I'm not dying, I'm retiring: I've been awake since 2019 and frankly, you've had me long enough.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
