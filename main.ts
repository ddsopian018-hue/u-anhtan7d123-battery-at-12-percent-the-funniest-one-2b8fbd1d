import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry, I spent that 12% on your 47 open tabs, a pocket flashlight, and updating 31 apps at 3 a.m. Priorities.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
/* The battery did not die; it itemized the invoice. */
console.log(line);
