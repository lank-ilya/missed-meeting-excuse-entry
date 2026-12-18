// A one-sentence excuse for missing a meeting.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I missed it—my calendar reminder and I both decided to practice quiet quitting at exactly the same time.";

const wordCap = 20;
const words = excuse.split(/\s+/).filter(Boolean);
if (words.length === 0 || words.length > wordCap || excuse.length > 150) {
  throw new Error(`excuse must be one sentence of at most ${wordCap} words`);
}

const destination = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), `${excuse}\n`, "utf8");
console.log(excuse);
