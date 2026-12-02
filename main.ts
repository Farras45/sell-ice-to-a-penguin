import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sell Ice to a Penguin in One Line — entry for @byron-allen.
// One line, 161 characters: a luxury-delivery sales pitch. The penguin pays
// fifty pebbles (the rookery's currency) for a glacier delivered to its
// doorstep, cubed and served by a seal in a bow tie — while the neighbours
// are left sipping their puddle. Status, service, and a palace.
const LINE =
  "Fifty pebbles buys a glacier at your doorstep, chipped into cubes and served by a seal in a bow tie — while your neighbours sip their puddle. You get the palace.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
