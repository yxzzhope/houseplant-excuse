// My houseplant did not simply die of neglect. It watched me search
// "how often is too often to water a plant" for the third time in a
// week, did the maths on its future, and chose a dignified exit
// before the next well-meaning flood arrived.
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_ENTRY_LENGTH = 160;

const line =
  "My houseplant didn't die — it saw my search history for 'how often is too often to water' and chose the dignified exit.";

// Guard: the entry must be exactly one sentence on one line.
if (line.includes("\n") || line.includes("\r")) {
  console.error("Entry must not contain a newline.");
  process.exit(1);
}

// Guard: keep the entry within the length limit, counted in characters
// the way a reader sees them rather than bytes on disk.
if (line.length > MAX_ENTRY_LENGTH) {
  console.error(`Entry must be at most ${MAX_ENTRY_LENGTH} characters.`);
  process.exit(1);
}

// Print exactly one line to stdout.
console.log(line);

// Also write the same line to entry.txt in the output directory.
const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  (existsSync("/output") ? "/output" : process.cwd());

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
