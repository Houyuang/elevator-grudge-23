import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The elevator explains itself, in its own first-person voice.
// Beat 1: it stopped between 5 and 6, on purpose, not by failure.
// Beat 2: the grudge is specific -- the man from 5 rides one floor
//         down while carrying a gym bag.
// Beat 3: the punishment fits the passenger exactly. Today the
//         workout he keeps dressing for finally happens to him,
//         and the punchline lands in the back half of the line.
const entry =
  "I stopped between 5 and 6 because the man from 5 rides one floor down with a gym bag. Today he gets the workout he keeps dressing for.";

// Gate self-check: UTF-8 text, 1-160 characters, not only white
// space, exactly one line, and no quotation marks wrapping it.
if (
  entry.length < 1 ||
  entry.length > 160 ||
  entry.trim().length === 0 ||
  entry.includes("\n") ||
  entry.startsWith('"')
) {
  console.error(`gate check failed: ${entry.length} chars`);
  process.exit(1);
}

// Punch-position check: the brief wants the laugh in the back half,
// so the final sentence must carry the reversal on its own and no
// explanation may follow it. The last six words are the hammer:
// "the workout he keeps dressing for" -- nothing after them.
const sentences = entry.split(". ").filter((s) => s.trim().length > 0);
const lastSentence = sentences[sentences.length - 1];
if (!lastSentence.includes("workout he keeps dressing for")) {
  console.error(`punch check failed: last sentence is "${lastSentence}"`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt")
  ? outDir
  : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
process.stdout.write(entry);
