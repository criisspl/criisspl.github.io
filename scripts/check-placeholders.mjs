// Fails (exit code 1) if any TODO placeholder is left in the data, so a half-finished portfolio isn't deployed.
// Imports the .ts files directly: Node 22.18+ (the 22 in CI) strips types without flags, and the code
// uses `import type` and `.ts` extensions. Avoids adding dependencies such as vite-node or tsx.
import { content } from "../src/data/content.ts";
import { listPending } from "../src/lib/pending.ts";

const pending = listPending(content);

if (pending.length > 0) {
  console.error(`There are ${pending.length} pending texts (TODO:) in src/data/content.ts:`);
  for (const path of pending) console.error(`  - ${path}`);
  process.exit(1);
}

console.log("No pending TODO placeholders.");
