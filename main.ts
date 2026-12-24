import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I wasn't hungry. I was just checking if the leftovers had missed me.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
