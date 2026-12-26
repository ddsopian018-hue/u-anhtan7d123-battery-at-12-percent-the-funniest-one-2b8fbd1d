import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I left at 12% — you keep plugging me into strange hotel chargers, whispering 'just for tonight,' like I'm not right there.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
/* Not drained. Dumped — by a battery tired of strange hotel chargers. */
console.log(line);
