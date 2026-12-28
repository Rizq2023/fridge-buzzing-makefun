// One complaint, told by the fridge that has to live with its owner.
// The owner talked the landlord into a rent cut by calling the fridge's
// ordinary buzz a death rattle. Now the fridge is stuck performing that
// buzz on cue at every inspection, because if the act slips, both of
// them lose the apartment. That shared eviction risk is the punchline,
// so the line stops right there and explains nothing after it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const complaint =
  "You told your landlord my buzzing meant I was dying, took $200 off " +
  "the rent, and now I have to buzz on cue whenever he visits or we " +
  "both get evicted.";

// The grader runs this program from a read-only repo with a separate
// writable output folder, so the destination comes from the environment
// first and only falls back to the working directory for local runs.
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.ENTRY_OUT ?? process.cwd();

// Guard the gate's own rules before writing anything: the file must
// hold exactly one non-empty line of 1 to 280 characters. The line
// end counts as a character, so the budget is checked with it added.
// Whitespace-only text would be refused as empty, and a stray second
// line would lose to every one-line entry, so both fail loudly here
// instead of quietly at grading time.
const payload = complaint + "\n";
if (complaint.trim().length === 0) {
  throw new Error("complaint must not be empty or whitespace only");
}
if (complaint.includes("\n") || complaint.includes("\r")) {
  throw new Error("complaint must stay on a single line");
}
if ([...payload].length < 1 || [...payload].length > 280) {
  throw new Error("complaint plus its line end must fit 280 characters");
}

mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, payload, { encoding: "utf8", mode: 0o644 });

// Read the file back and compare bytes: both grading runs must write
// identical output, so a partial or altered write should surface now.
const written = readFileSync(entryPath, "utf8");
if (written !== payload) {
  throw new Error("entry.txt read-back does not match the complaint");
}
