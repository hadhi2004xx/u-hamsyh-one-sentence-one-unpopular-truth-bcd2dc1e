// One Sentence, One Unpopular Truth: a single brutally honest line about
// everyday life. The joke names a habit everyone has but nobody admits:
// nobody reads the group chat, they just wait for someone else to ask
// what was decided. Gate: UTF-8, 1 to 200 characters, one sentence.
// Verified this session: writes exactly 107 characters, byte-identical
// across runs, inside the 1 to 200 gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "Nobody reads the group chat, everyone just waits for someone ",
  "brave enough to ask what was actually decided.",
];
const line = parts.join("");
const MAX = 200;

if (!line.trim() || line.length > MAX || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${line.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
