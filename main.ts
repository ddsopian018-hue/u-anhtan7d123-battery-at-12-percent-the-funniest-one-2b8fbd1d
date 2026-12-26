import * as nodeFs from "node:fs";
import * as nodePath from "node:path";

/* The speaker is the battery itself, filing a breakup note. */
/* Twelve percent is not empty; it is the moment loyalty ends. */
/* The hotel chargers make every rescue sound like a one-night fling. */

const breakupNote =
  "I left at 12% — you keep plugging me into strange hotel chargers, whispering 'just for tonight,' like I'm not right there.";

const outputHome = process.env.MAKEFUN_OUTPUT_DIR || process.cwd();

nodeFs.mkdirSync(outputHome, { recursive: true });
nodeFs.writeFileSync(nodePath.join(outputHome, "entry.txt"), `${breakupNote}\n`, "utf8");

process.stdout.write(`${breakupNote}\n`);
