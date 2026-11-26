// Five Seconds to Explain the Glass — explain the glass in
// five seconds. make.fun entry for
// u-po-pu-five-seconds-to-explain-the-glass-934d9949.
// Writes the explanation, one line, to /output/entry.txt.
//
// The explanation is funny because it answers the old
// half-full / half-empty question with a third option: the
// glass is completely empty if you are the one who has to wash
// it. The speaker is the one who has to wash it — the
// philosopher's glass is the dishwasher's problem.

import * as fs from "node:fs";

const explanation =
  "The glass is half full to an optimist, half empty to a pessimist, and completely empty if you're the one who has to wash it. I am the one who has to wash it.";

const CEILING = 200;

function emit(text: string): void {
  if (text.length < 1 || text.length > CEILING) {
    throw new Error(`explanation must be 1-${CEILING} characters; got ${text.length}`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("explanation must be a single non-blank line");
  }
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", text, "utf8");
}

emit(explanation);
console.log(`wrote /output/entry.txt (${explanation.length} characters)`);
console.log(explanation);
