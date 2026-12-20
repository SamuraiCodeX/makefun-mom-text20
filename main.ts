import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 120;
// All caps plus one autocorrect she fully commits to: soup becomes soul,
// and she rolls with it instead of correcting herself.
const message =
  "HI HONEY ITS MOM. THE PHONE KEEPS CHANGING SOUP TO SOUL. ANYWAY COME GET YOUR SOUL BEFORE IT GETS COLD. LOVE MOM";

function validate(value: string): void {
  if (value.trim().length === 0) throw new Error("empty entry");
  if (/[\r\n]/.test(value)) throw new Error("entry must stay on one line");
  if (value.length > LIMIT) throw new Error(`entry exceeds ${LIMIT} characters`);
}

validate(message);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), message + "\n", "utf8");
