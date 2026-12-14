import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Pocket Treasure Day: carry one tiny found thing in your pocket all day, then leave it somewhere a stranger might find a smile.";

// Guard the 140-character cap so a future wording tweak cannot break validity.
if (entry.length > 140) throw new Error(`entry is ${entry.length} characters`);

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry);
} catch {
  // Local run without /output: the printed line below is the entry.
}
console.log(entry);
